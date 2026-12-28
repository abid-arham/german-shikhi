import { state } from "../../lib/store";
import type { TArticle } from "../../utils/article";
import { articleOf } from "../../utils/article";
import type { IWord } from "../level/level.interface";
import type { TGameId } from "./game.interface";

// Endings that give a noun's article away. Only the ones with no exception in the course.
const ENDINGS: [ending: RegExp, article: TArticle][] = [
	[/(ung|heit|keit|schaft|tät|ion)$/, "die"],
	[/(chen)$/, "das"],
	[/(tag)$/, "der"],
];

/** The ending that tells a noun's article, or null. */
const articleTip = (
	german: string,
): { ending: string; article: TArticle } | null => {
	for (const [pattern, article] of ENDINGS) {
		const ending = pattern.exec(german)?.[1];
		if (ending) {
			return { ending, article };
		}
	}
	return null;
};

const getNouns = (words: IWord[]) => words.filter((word) => articleOf(word.de));

const getBest = (game: TGameId) => state.best?.[game] ?? 0;

/** Keeps a new best score. True if it is one. */
const keepBest = (game: TGameId, right: number) => {
	if (right <= getBest(game)) {
		return false;
	}
	state.best = { ...state.best, [game]: right };
	return true;
};

export const GameService = { articleTip, getNouns, getBest, keepBest };
