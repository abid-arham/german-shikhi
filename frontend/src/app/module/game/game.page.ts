import { ArticlePage } from "./article.page";
import type { TGameId } from "./game.interface";
import { LetterPage } from "./letter.page";
import { NumberPage } from "./number.page";

const starters: Record<TGameId, () => void> = {
	articles: ArticlePage.startArticles,
	numbers: NumberPage.startNumbers,
	letters: LetterPage.startLetters,
};

const startGame = (game: TGameId) => starters[game]();

export const GamePage = { startGame };
