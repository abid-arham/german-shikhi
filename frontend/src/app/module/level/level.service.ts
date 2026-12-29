import { state } from "../../lib/store";
import type { ICard } from "../lesson/lesson.interface";
import { LessonService } from "../lesson/lesson.service";
import { LEVELS, WORDS } from "./level.data";
import type {
	ILevelState,
	IWord,
	TActivityId,
	TTaskId,
} from "./level.interface";

/** Share of right answers that a level test needs. */
const PASS_SHARE = 0.8;

const LAST_STATION = "Berlin";

const answersToPass = (total: number) => Math.ceil(total * PASS_SHARE);

const isPassed = (right: number, total: number) =>
	right >= answersToPass(total);

/**
 * Where a level stands. A level opens when the one before it passes its test. Inside a level, tasks open in order:
 * the lessons, listening, typing, grammar, sentence building, exam practice, then the level test.
 */
const levelState = (
	level: number,
	words: IWord[],
	cards: Record<string, ICard>,
	done: Record<string, boolean>,
): ILevelState => {
	const own = words.filter((word) => word.level === level);
	const lesson = LessonService.nextLesson(own, cards);
	const isOpenAfter = (...tasks: TTaskId[]) =>
		!lesson && tasks.every((task) => done[`${level}:${task}`]);

	return {
		open: level === 0 || Boolean(done[`${level - 1}:test`]),
		passed: Boolean(done[`${level}:test`]),
		words: own,
		lesson,
		// The story and speaking practice are optional, so nothing waits for them.
		story: isOpenAfter(),
		say: isOpenAfter(),
		listen: isOpenAfter(),
		type: isOpenAfter("listen"),
		grammar: isOpenAfter("listen", "type"),
		build: isOpenAfter("listen", "type", "grammar"),
		exam: isOpenAfter("listen", "type", "grammar", "build"),
		test: isOpenAfter("listen", "type", "grammar", "build", "exam"),
	};
};

/** The learner's own state of a level. */
const getLevel = (level: number) =>
	levelState(level, WORDS, state.cards, state.done);

const isTaskDone = (level: number, task: TActivityId) =>
	Boolean(state.done[`${level}:${task}`]);

/** Marks a task as done. True if it wasn't done before. */
const markDone = (level: number, task: TActivityId) => {
	const isFirstTime = !isTaskDone(level, task);
	state.done[`${level}:${task}`] = true;
	return isFirstTime;
};

const townAfter = (level: number) => LEVELS[level + 1]?.town ?? LAST_STATION;

/** Every town from the first level to the exam. */
const getRoute = () => [...LEVELS.map(({ town }) => town), LAST_STATION];

export const LevelService = {
	PASS_SHARE,
	answersToPass,
	isPassed,
	levelState,
	getLevel,
	isTaskDone,
	markDone,
	townAfter,
	getRoute,
};
