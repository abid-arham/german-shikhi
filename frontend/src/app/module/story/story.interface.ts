import type { TChoiceQuestion } from "../exercise/exercise.interface";

export type TStoryLine = [speaker: string, german: string, bangla: string];

/** One episode: a talk, then questions about it. */
export interface IStory {
	title: string;
	pic: string;
	intro: string;
	lines: TStoryLine[];
	/** How the episode ends, shown with the result. */
	end: string;
	questions: TChoiceQuestion[];
}
