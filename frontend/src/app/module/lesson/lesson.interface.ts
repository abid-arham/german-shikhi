import type { IWord } from "../level/level.interface";

/** A word's place in the review schedule. */
export interface ICard {
	/** How many reviews in a row it was remembered, up to the last gap. -1 after a miss. */
	box: number;
	/** When to ask it again. */
	due: number;
}

export interface ILesson {
	number: number;
	total: number;
	words: IWord[];
}

/** The next thing to do on the route. */
export interface IStep {
	level: number;
	label: string;
	/** Open without a ticket. */
	free: boolean;
	start: () => void;
}

export interface ILessonOptions {
	/** Words to learn. */
	fresh: IWord[];
	/** Learned words to review. */
	due: IWord[];
	/** Finds what comes after this lesson. */
	findNext?: () => IStep | null;
}
