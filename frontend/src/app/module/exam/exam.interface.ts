import type { TChoiceQuestion } from "../exercise/exercise.interface";

/** A gap to fill in, as on the exam form. */
export type TGapQuestion = [prompt: string, solution: string];

export type TExamQuestion = TChoiceQuestion | TGapQuestion;

/** A chosen answer's index, or the text typed into a gap. */
export type TExamAnswer = number | string | undefined;

export interface IExamTask {
	part: string;
	intro: string;
	text?: string;
	/** Set when the text is heard: its speakers in order, M a man and F a woman. */
	listen?: string;
	questions: TExamQuestion[];
}
