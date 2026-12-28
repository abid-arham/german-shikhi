import type { TRandom } from "../../utils/shuffle";
import { shuffle } from "../../utils/shuffle";
import type { IWord } from "../level/level.interface";
import type {
	IWordQuestion,
	TTypedResult,
	TWordQuestionKind,
} from "./exercise.interface";

/** Each game and test asks this many words, like each part of the Goethe exam (15 questions). */
const ROUND_SIZE = 15;

const sample = <T>(items: T[], random: TRandom = Math.random) =>
	shuffle(items, random).slice(0, ROUND_SIZE);

/** One question per sampled word. Each offers the word and two others from the whole list. */
const createWordQuestions = (
	words: IWord[],
	kinds: TWordQuestionKind[],
	random: TRandom = Math.random,
): IWordQuestion[] =>
	sample(words, random).map((word, index) => {
		const others = words.filter((other) => other !== word);
		return {
			word,
			kind: kinds[index % kinds.length],
			choices: shuffle([word, ...shuffle(others, random).slice(0, 2)], random),
		};
	});

/** Makes typed German comparable: case, punctuation and extra spaces don't count, and ae/oe/ue/ss stand for ä/ö/ü/ß. */
const simplify = (text: string) =>
	text
		.toLowerCase()
		.replace(/ä/g, "ae")
		.replace(/ö/g, "oe")
		.replace(/ü/g, "ue")
		.replace(/ß/g, "ss")
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "") // other accents: Café = Cafe
		.replace(/[^a-z0-9 ]/g, "")
		.replace(/\s+/g, " ")
		.trim();

const withoutArticle = (text: string) => text.replace(/^(der|die|das) /, "");

/** U-Bahn, U Bahn and UBahn all count. */
const withoutSpaces = (text: string) => text.replace(/ /g, "");

const checkTyped = (typed: string, solution: string): TTypedResult => {
	const given = simplify(typed);
	const wanted = simplify(solution);
	if (withoutSpaces(given) === withoutSpaces(wanted)) {
		return "right";
	}
	const isSameWord =
		withoutSpaces(withoutArticle(given)) ===
		withoutSpaces(withoutArticle(wanted));
	return given && isSameWord ? "article" : "wrong";
};

/** A sentence's words as tiles, without its final . ? or ! (a comma stays on its word). */
const sentenceWords = (sentence: string) =>
	sentence.replace(/[.?!]$/, "").split(" ");

/** Whether the tiles were put in the right order. Equal words are interchangeable. */
const isBuiltRight = (chosen: string[], sentence: string) =>
	chosen.join(" ") === sentenceWords(sentence).join(" ");

/** The tiles in random order, never already in the right order. */
const createTiles = (sentence: string, random: TRandom = Math.random) => {
	const words = sentenceWords(sentence);
	if (new Set(words).size < 2) {
		return words;
	}
	let tiles = shuffle(words, random);
	while (isBuiltRight(tiles, sentence)) {
		tiles = shuffle(words, random);
	}
	return tiles;
};

export const ExerciseService = {
	ROUND_SIZE,
	sample,
	createWordQuestions,
	checkTyped,
	sentenceWords,
	createTiles,
	isBuiltRight,
};
