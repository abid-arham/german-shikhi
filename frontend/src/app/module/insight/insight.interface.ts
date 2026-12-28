import type { IWord } from "../level/level.interface";

/** How well the course's words are known, sorted by their place in the review schedule. */
export interface IMemory {
	/** Remembered often enough to wait two weeks or more. */
	strong: IWord[];
	learning: IWord[];
	/** Missed the last time they were asked. */
	missed: IWord[];
}
