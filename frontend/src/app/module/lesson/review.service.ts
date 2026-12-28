import { save, state } from "../../lib/store";
import { DAY, startOfDay } from "../../utils/date";
import type { IWord } from "../level/level.interface";
import { REVIEW_GAPS } from "./lesson.constant";
import type { ICard } from "./lesson.interface";

/**
 * Spaced review with Leitner boxes. A word you remember waits longer each time;
 * a word you miss starts again and comes back in the same session. A new word has no card yet.
 */
const review = (
	card: ICard | undefined,
	remembered: boolean,
	now = Date.now(),
): ICard => {
	if (!remembered) {
		return { box: -1, due: now };
	}
	const box = Math.min((card?.box ?? -1) + 1, REVIEW_GAPS.length - 1);
	return { box, due: startOfDay(now) + REVIEW_GAPS[box] * DAY };
};

const isDue = (card: ICard, now = Date.now()) => card.due <= now;

const getDueWords = (words: IWord[]) =>
	words.filter((word) => {
		const card = state.cards[word.de];
		return card && isDue(card);
	});

const saveAnswer = (word: IWord, remembered: boolean) => {
	state.cards[word.de] = review(state.cards[word.de], remembered);
	save();
};

export const ReviewService = { review, isDue, getDueWords, saveAnswer };
