import type { IWord } from "../level/level.interface";

/** The words of a lesson, beside it. */
export interface IWordBoard {
	element: HTMLElement;
	/** Shown to learn: its German can be read. */
	meet: (word: IWord) => void;
	/** From here on the words are asked, so their German is covered. */
	cover: () => void;
	/** Answered: uncovered if it was remembered. */
	mark: (word: IWord, remembered: boolean) => void;
}

/** The answers of a game or test, beside it. */
export interface IScoreBoard {
	element: HTMLElement;
	mark: (right: boolean) => void;
}

/** A part of the mock exam, as listed beside it. */
export interface IExamPart {
	icon: string;
	bn: string;
	name: string;
	minutes: number;
}

/** A question on the answer sheet beside a mock paper. */
export interface ISheetItem {
	label: string;
	isAnswered: boolean;
	goTo: () => void;
}
