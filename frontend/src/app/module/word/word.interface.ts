import type { IWord } from "../level/level.interface";

/** A part of the word book. */
export interface IWordFilter {
	label: string;
	has: (word: IWord) => boolean;
}
