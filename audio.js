// Every German text the app speaks, and the name of its recording in audio/.
// tools/make-audio.py makes the recordings from this list, so a corrected text gets a new file by running it again.
import { EXAM } from './exam.js';
import { PAPERS } from './mock.js';
import { LEVELS, WORDS } from './words.js';
import { GRAMMAR } from './grammar.js';
import { LETTERS, letterText } from './sounds.js';
import { RINA, STORIES } from './stories.js';
import { numberDe } from './course.js';

/** The recording's file name: a short hash of the text (32-bit FNV-1a). */
export function audioName(text) {
  let hash = 0x811c9dc5;
  for (const byte of new TextEncoder().encode(text)) hash = Math.imul(hash ^ byte, 0x01000193) >>> 0;
  return `${hash.toString(16).padStart(8, '0')}.mp3`;
}

// Speakers, in order: M a man, F a woman. The man's voice is the clearer model, so he reads the words and sentences,
// except the few that only a woman would say.
const womanSays = /Rina\.|Krankenschwester|Mein Mann/;
const tasks = [...EXAM.flat(), ...PAPERS.flat().flatMap((part) => part.tasks)];
const all = [
  ...WORDS.map((w) => [w.de, 'M']),
  ...LEVELS.flatMap((level) => level.sentences).map(([de]) => [de, womanSays.test(de) ? 'F' : 'M']),
  ...tasks.filter((t) => t.listen || t.plays).map((t) => [t.text, t.listen || t.voices]),
  // Sample answers of the speaking part: a woman in the first paper (Rina), a man in the second (Karim).
  ...PAPERS.flatMap((paper, p) => paper.at(-1).tasks.flatMap((t) => t.questions.map((q) => [q.model, p % 2 ? 'M' : 'F']))),
  ...STORIES.flatMap((s) => s.lines).map(([who, de]) => [de, who === RINA ? 'F' : 'M']),
  ...GRAMMAR.flatMap((g) => g.points.flatMap((p) => p.ex ?? [])).map(([de]) => [de, womanSays.test(de) ? 'F' : 'M']),
  ...LETTERS.map(([letter]) => [letterText(letter), 'M']),
  ...Array.from({ length: 100 }, (_, x) => [numberDe(x), 'M']), // the number game
];
/** text → its speakers. A text used twice is recorded once. */
export const SPOKEN = new Map(all.reverse());
