import { DAY, startOfDay } from "../../utils/date";
import { REVIEW_GAPS } from "../lesson/lesson.constant";
import type { ICard } from "../lesson/lesson.interface";
import type { IWord } from "../level/level.interface";
import type { IMemory } from "./insight.interface";

const STRONG_GAP_DAYS = 14;
const STRONG_BOX = REVIEW_GAPS.indexOf(STRONG_GAP_DAYS);

const getMemory = (words: IWord[], cards: Record<string, ICard>): IMemory => {
	const memory: IMemory = { strong: [], learning: [], missed: [] };
	for (const word of words) {
		const card = cards[word.de];
		if (!card) {
			continue;
		}
		if (card.box < 0) {
			memory.missed.push(word);
		} else if (card.box < STRONG_BOX) {
			memory.learning.push(word);
		} else {
			memory.strong.push(word);
		}
	}
	return memory;
};

/** The same word all day, another one tomorrow. */
const getWordOfDay = (words: IWord[], now = Date.now()) =>
	words[Math.round(startOfDay(now) / DAY) % words.length];

/** When the next learned word is due, or nothing if none has been learned. */
const getNextReview = (cards: Record<string, ICard>) => {
	const times = Object.values(cards).map(({ due }) => due);
	return times.length ? Math.min(...times) : undefined;
};

export const InsightService = { getMemory, getWordOfDay, getNextReview };
