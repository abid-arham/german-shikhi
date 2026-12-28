import { audioName } from "../utils/audioName";

interface ISayOptions {
	slow?: boolean;
	/** Runs when the sound ended or was cut off. */
	onend?: () => void;
	/** Runs when neither the recording nor a German voice can be played. */
	onfail?: () => void;
}

const player = new Audio();
let soundOver: (() => void) | null = null;

const germanVoice = () =>
	"speechSynthesis" in window
		? speechSynthesis
				.getVoices()
				.find((voice) => voice.lang.toLowerCase().startsWith("de"))
		: undefined;

const speak = (
	text: string,
	voice: SpeechSynthesisVoice,
	slow: boolean,
	over: () => void,
) => {
	const speech = new SpeechSynthesisUtterance(text);
	speech.lang = "de-DE";
	speech.voice = voice;
	speech.rate = slow ? 0.55 : 0.9;
	speech.onend = over;
	speech.onerror = over;
	setTimeout(over, 30000); // some phones never report the end
	speechSynthesis.speak(speech);
};

export const hush = () => {
	player.onerror = null;
	player.onended = null;
	player.pause();
	if ("speechSynthesis" in window) {
		speechSynthesis.cancel();
	}
	soundOver?.();
};

/** Plays the text's recording. If it can't load, the phone's German voice reads it. */
export const say = (
	text: string,
	{ slow = false, onend, onfail }: ISayOptions = {},
) => {
	hush();

	const over = () => {
		if (soundOver === over) {
			soundOver = null;
			onend?.();
		}
	};
	soundOver = over;
	player.onended = over;
	player.onerror = () => {
		const voice = germanVoice();
		if (voice) {
			speak(text, voice, slow, over);
			return;
		}
		onfail?.();
		over();
	};

	player.defaultPlaybackRate = slow ? 0.7 : 1;
	player.src = `audio/${audioName(text)}`;
	player.play().catch((error: DOMException) => {
		// No sound before the first tap; the button still works.
		if (error.name === "NotAllowedError") {
			over();
		}
	});
};
