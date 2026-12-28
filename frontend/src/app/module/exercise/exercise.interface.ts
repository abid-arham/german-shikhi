import type { IWord } from "../level/level.interface";

/** The question, its choices, the index of the right one, and maybe why it's right. */
export type TChoiceQuestion = [
	prompt: string,
	choices: string[],
	answer: number,
	why?: string,
];

export type TWordQuestionKind = "read" | "listen";

/** "Which word is this?", with three to choose from. */
export interface IWordQuestion {
	word: IWord;
	kind: TWordQuestionKind;
	choices: IWord[];
}

/** "article" means that the word is right, but der, die or das is wrong or missing. */
export type TTypedResult = "right" | "article" | "wrong";

export interface IRoundResult {
	right: number;
	total: number;
}

/** A game or test: one question after the other, then its result. */
export interface IRoundOptions<Q> {
	questions: Q[];
	showQuestion: (question: Q) => void;
	showResult: (result: IRoundResult) => void;
	/** Shown before the first question. */
	showIntro?: () => void;
	/** The town it belongs to. Games go with the one that the learner has reached. */
	level?: number;
	/** Open without a ticket. */
	free?: boolean;
}
