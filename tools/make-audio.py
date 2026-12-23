"""Makes the German recordings in audio/ from the texts in audio.js.

    pip install piper-tts pocket-tts faster-whisper        (also needs ffmpeg and node)
    python tools/make-audio.py <folder with the Thorsten voice files> M     the texts only the man reads (quick)
    python tools/make-audio.py <folder with the Thorsten voice files> F     the rest (slow, needs about 2 GB of memory)

Only missing recordings are made, so run it again after correcting a text. Recordings no longer used are listed, not deleted.
Run one at a time. Longer texts are transcribed as a check, and a bad take is made again.

Voices:
  M  de_DE-thorsten-medium from https://huggingface.co/rhasspy/piper-voices (.onnx and .onnx.json). Data: Thorsten-Voice, CC0
  F  "vera" of Kyutai Pocket TTS (CC BY 4.0, downloads itself). Voice: VCTK speaker p229, CC BY 4.0. Credited on the plan page.
"""
import difflib, json, re, subprocess, sys
from functools import cache
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
RATE = 24000
NUMBERS = 'null eins zwei drei vier fünf sechs sieben acht neun'.split()


@cache
def man():
    import onnxruntime
    session = onnxruntime.InferenceSession
    def one_thread(path, sess_options=None, **kw):  # more threads make this small model slower, and parts can run side by side
        options = sess_options or onnxruntime.SessionOptions()
        options.intra_op_num_threads = 1
        return session(path, sess_options=options, **kw)
    onnxruntime.InferenceSession = one_thread
    from piper import PiperVoice, SynthesisConfig
    voice = PiperVoice.load(Path(sys.argv[1]) / 'de_DE-thorsten-medium.onnx')
    config = SynthesisConfig(length_scale=1.12)
    return lambda text, take: resample(np.concatenate([c.audio_float_array for c in voice.synthesize(text, config)]), voice.config.sample_rate)


@cache
def woman():
    import torch
    torch.set_num_threads(3)
    from pocket_tts import TTSModel
    model = TTSModel.load_model(language='german')
    state = model.get_state_for_audio_prompt('vera')
    def read(text, take):
        torch.manual_seed(take)
        return resample(model.generate_audio(state, text).numpy(), model.sample_rate)
    return read


@cache
def listener():
    from faster_whisper import WhisperModel
    return WhisperModel('base', compute_type='int8', cpu_threads=3)


def resample(x, rate, to=RATE):
    return np.interp(np.arange(0, len(x), rate / to), np.arange(len(x)), x).astype(np.float32)


def spoken(text):
    """The text as it should be read: letters spelled out get a pause each, and a lone word ends like a sentence."""
    text = text.replace(' …', '').replace(' – ', ', ')
    return text if text[-1] in '.?!' else text + '.'


def trim(x, keep=0.06):
    """Cuts silence from both ends, leaving a little."""
    loud = np.flatnonzero(np.abs(x) > 0.015)
    if not len(loud):
        raise ValueError('silent recording')
    pad = int(keep * RATE)
    return x[max(0, loud[0] - pad):loud[-1] + 2 * pad]


def heard(x):
    segments, _ = listener().transcribe(resample(x, RATE, 16000), language='de', beam_size=1, temperature=0,
                                        condition_on_previous_text=False, max_new_tokens=120)
    return ' '.join(s.text for s in segments).strip()


def alike(a, b):
    def plain(s):
        for i, name in enumerate(NUMBERS):  # phone numbers are heard as digits, in any grouping
            s = re.sub(rf'\b{name}\b', str(i), s.lower())
        return re.sub(r'[^a-zäöüß0-9]', '', s)
    return difflib.SequenceMatcher(None, plain(a), plain(b)).ratio()


def record(text, voices):
    pieces = []
    for who, line in zip(voices, text.split(' — ') if len(voices) > 1 else [text], strict=True):
        line = spoken(line)
        best = (-1, None, '')
        for take in range(4 if who == 'F' else 1):
            x = trim({'M': man, 'F': woman}[who]()(line, take))
            if len(line) < 25:  # too short for the check to be fair
                best = (1, x, '')
                break
            got = heard(x)
            best = max(best, (alike(line, got), x, got), key=lambda b: b[0])
            if best[0] > 0.9:
                break
        if best[0] < 0.8:
            print(f'listen to this one ({best[0]:.2f}): {line}\n    heard: {best[2]}', flush=True)
        pieces += [best[1] / np.abs(best[1]).max() * 0.85, np.zeros(int(0.45 * RATE), np.float32)]
    return np.concatenate(pieces[:-1])


def main():
    woman_too = sys.argv[2] == 'F'
    items = json.loads(subprocess.run(
        ['node', '-e', "import('./audio.js').then(({SPOKEN,audioName})=>console.log(JSON.stringify([...SPOKEN].map(([t,v])=>[audioName(t),t,v]))))"],
        cwd=ROOT, capture_output=True, text=True, check=True).stdout)
    unused = {p.name for p in (ROOT / 'audio').glob('*.mp3')} - {name for name, *_ in items}
    if unused:
        print('no longer used:', *sorted(unused))
    for name, text, voices in items:
        out = ROOT / 'audio' / name
        if ('F' in voices) == woman_too and not out.exists():
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-b:a', '48k', out],
                           input=record(text, voices).tobytes(), check=True)


if __name__ == '__main__':
    main()
