import type { TExamAnswer, TExamQuestion } from "../exam/exam.interface";
import type { TVoices } from "../sound/sound.interface";

/** Worth up to `max` points, marked by the learner against the sample answer. */
export interface ISelfMarkedQuestion {
	ask: string;
	max: number;
	model: string;
}

export type TMockQuestion = TExamQuestion | ISelfMarkedQuestion;

export interface IMockTask {
	part: string;
	intro: string;
	text?: string;
	/** Set when the text is heard: how many times it can be played. */
	plays?: number;
	voices?: TVoices;
	/** Adds a box for a free message. */
	write?: boolean;
	/** The message's sample answer. */
	model?: string;
	questions: TMockQuestion[];
}

export interface IMockPart {
	name: string;
	bn: string;
	icon: string;
	minutes: number;
	about: string;
	tasks: IMockTask[];
}

export type TMockPaper = IMockPart[];

/** A question and the key its answer is saved under. */
export interface IKeyedQuestion<Q extends TMockQuestion = TMockQuestion> {
	task: IMockTask;
	question: Q;
	key: string;
}

/** The learner's own marks: 0, 0.5 or 1 for each question key. */
export type TMarks = Record<string, number>;

export type TAnswers = Record<string, TExamAnswer>;

/** An exam that has begun. It's saved, so it survives a break or a closed browser. */
export interface IMockSitting {
	paper: number;
	part: number;
	/** When the current part's time is up. Null between parts. */
	endsAt: number | null;
	/** The learner is marking the part just handed in. */
	marking: boolean;
	/** The last part was handed in by the clock. */
	late: boolean;
	given: TAnswers;
	plays: Record<string, number>;
	marks: TMarks;
}

export interface IMockScore {
	/** Raw points of each part, out of 15. */
	parts: number[];
	/** Out of 100. */
	points: number;
	passed: boolean;
}
