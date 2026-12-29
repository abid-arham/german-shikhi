import type { ILesson } from "../lesson/lesson.interface";

export type TSentence = [german: string, bangla: string];
export type TWordEntry = [german: string, bangla: string, picture: string];
export type TLessonEntry = [topic: string, words: TWordEntry[]];

/** One town on the way from Frankfurt to Berlin. */
export interface ILevel {
	title: string;
	town: string;
	fact: string;
	icon: string;
	grammar: string;
	exam: string;
	sentences: TSentence[];
	lessons: TLessonEntry[];
}

export interface IWord {
	de: string;
	bn: string;
	pic: string;
	topic: string;
	level: number;
}

export type TTaskId =
	| "story"
	| "say"
	| "listen"
	| "type"
	| "grammar"
	| "build"
	| "exam"
	| "test";

/** Everything that is ticked off per level. The chat isn't one of the level's own tasks. */
export type TActivityId = TTaskId | "chat";

/** What a level asks after its lessons. */
export interface ITask {
	id: TTaskId;
	icon: string;
	label: string;
	/** What finishing it opens. */
	opens?: string;
	/** Can be done again after it's finished. */
	again?: boolean;
}

/** Where a learner stands in a level: which tasks are open, and the lesson that comes next. */
export interface ILevelState extends Record<TTaskId, boolean> {
	open: boolean;
	passed: boolean;
	words: IWord[];
	lesson: ILesson | null;
}
