import type { TChoiceQuestion } from "../exercise/exercise.interface";
import type { TSentence } from "../level/level.interface";

export interface IGrammarPoint {
	/** Heading. */
	h: string;
	/** Explanation. */
	p: string;
	/** Rows of cells. The first row is the heading row. */
	table?: string[][];
	/** Examples, which are spoken. */
	ex?: TSentence[];
}

export interface IGrammarLesson {
	title: string;
	points: IGrammarPoint[];
	quiz: TChoiceQuestion[];
}
