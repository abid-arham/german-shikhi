import { numberInGerman } from "../../utils/number";
import { CHATS } from "../chat/chat.data";
import { EXAM } from "../exam/exam.data";
import { GRAMMAR } from "../grammar/grammar.data";
import { LEVELS, WORDS } from "../level/level.data";
import { PAPERS } from "../mock/mock.data";
import { MockService } from "../mock/mock.service";
import { RINA, STORIES } from "../story/story.data";
import { LETTERS } from "./sound.data";
import type { TVoices } from "./sound.interface";
import { SoundService } from "./sound.service";

// The man's voice is the clearer model, so he reads the words and sentences, except the few that only a woman would say.
const WOMAN_SAYS = /Rina\.|Krankenschwester|Mein Mann/;

const voiceOf = (text: string): TVoices => (WOMAN_SAYS.test(text) ? "F" : "M");

type TRecording = [text: string, voices: TVoices];

const recordings: TRecording[] = [
	...WORDS.map((word): TRecording => [word.de, "M"]),
	...LEVELS.flatMap((level) => level.sentences).map(
		([text]): TRecording => [text, voiceOf(text)],
	),
	...EXAM.flat().flatMap(({ text, listen }): TRecording[] =>
		text && listen ? [[text, listen]] : [],
	),
	...PAPERS.flat()
		.flatMap((part) => part.tasks)
		.flatMap(({ text, plays, voices }): TRecording[] =>
			text && plays && voices ? [[text, voices]] : [],
		),
	// Sample answers of the speaking part: a woman in the first paper (Rina), a man in the second (Karim).
	...PAPERS.flatMap((paper, index) =>
		(paper.at(-1)?.tasks ?? [])
			.flatMap((task) => task.questions)
			.filter(MockService.isSelfMarked)
			.map(({ model }): TRecording => [model, index % 2 ? "M" : "F"]),
	),
	...STORIES.flatMap((story) => story.lines).map(
		([speaker, text]): TRecording => [text, speaker === RINA ? "F" : "M"],
	),
	...CHATS.flatMap((chat) => chat.turns).flatMap(
		({ rina, reply }): TRecording[] => [
			[rina[0], "F"],
			[reply[0], "M"],
		],
	),
	...GRAMMAR.flatMap((lesson) => lesson.points)
		.flatMap((point) => point.ex ?? [])
		.map(([text]): TRecording => [text, voiceOf(text)]),
	...LETTERS.map(
		([letter]): TRecording => [SoundService.letterText(letter), "M"],
	),
	...Array.from(
		{ length: 100 },
		(_item, number): TRecording => [numberInGerman(number), "M"],
	),
];

/** Every recorded text and its speakers. A text used twice is recorded once, as first listed. */
export const RECORDINGS = new Map<string, TVoices>(recordings.reverse());
