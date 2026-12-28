import { WORDS } from "../level/level.data";
import type { IWord } from "../level/level.interface";
import { LESSON_SIZE } from "./lesson.constant";
import type { ICard, ILesson } from "./lesson.interface";

/** The first lesson is open to everyone. */
const FREE_WORDS = WORDS.slice(0, LESSON_SIZE);

const isFree = (word: IWord) => FREE_WORDS.includes(word);

const isFirstLessonDone = (cards: Record<string, ICard>) =>
	FREE_WORDS.every((word) => cards[word.de]);

/** The next words never studied, and which lesson they belong to. */
const nextLesson = (
	words: IWord[],
	cards: Record<string, ICard>,
): ILesson | null => {
	const first = words.findIndex((word) => !cards[word.de]);
	if (first === -1) {
		return null;
	}
	const number = Math.floor(first / LESSON_SIZE) + 1;
	return {
		number,
		total: Math.ceil(words.length / LESSON_SIZE),
		words: words
			.slice(first, number * LESSON_SIZE)
			.filter((word) => !cards[word.de]),
	};
};

export const LessonService = { isFree, isFirstLessonDone, nextLesson };
