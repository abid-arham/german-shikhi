import type { IGame, TGameId } from "./game.interface";

/** Games outside the towns. The best score of each is kept. */
export const GAMES: Record<TGameId, IGame> = {
	articles: {
		icon: "🏁",
		label: "der, die, das দৌড়",
		about: "৬০ সেকেন্ডে কয়টা ঠিক?",
	},
	numbers: {
		icon: "🔢",
		label: "সংখ্যা শুনুন",
		about: "শুনে সংখ্যায় লিখুন",
	},
	letters: {
		icon: "🔤",
		label: "বর্ণ চিনুন",
		about: "শুনে ঠিক বর্ণটি বাছুন",
	},
};

/** Letters whose names are easily confused. */
export const SIMILAR_LETTERS = [
	"AEIÄ",
	"GJKH",
	"VWFB",
	"UÜOÖ",
	"CZSß",
	"BDPT",
	"MNLR",
	"QXYU",
];
