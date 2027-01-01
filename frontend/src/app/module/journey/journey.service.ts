import { t, toTitle } from "../../language/language";
import { state } from "../../lib/store";
import { DAY, startOfDay } from "../../utils/date";
import { formatNumber } from "../../utils/format";
import type { IStep } from "../lesson/lesson.interface";
import { LessonPage } from "../lesson/lesson.page";
import { LessonService } from "../lesson/lesson.service";
import { LEVELS } from "../level/level.data";
import type { IWord } from "../level/level.interface";
import { LevelService } from "../level/level.service";
import { LevelTask } from "../level/level.task";
import { TASKS } from "../level/level.task.data";
import { STORIES } from "../story/story.data";
import { MOCK_EXAM_DAYS } from "./journey.constant";
import type { IPace } from "./journey.interface";

/** How many lessons a day finish the course in time. */
const getPace = (examDay: string, lessonsLeft: number, now: number): IPace => {
	const exam = new Date(`${examDay}T00:00`).getTime();
	const days = Math.round((exam - startOfDay(now)) / DAY);
	return {
		days,
		lessonsPerDay:
			days > 0
				? Math.ceil(lessonsLeft / Math.max(1, days - MOCK_EXAM_DAYS))
				: 0,
	};
};

const countLessonsLeft = () =>
	LEVELS.reduce((sum, _level, level) => {
		const { lesson } = LevelService.getLevel(level);
		return sum + (lesson ? lesson.total - lesson.number + 1 : 0);
	}, 0);

const startLesson = (words: IWord[]) =>
	LessonPage.startLesson({ fresh: words, due: [], findNext: findNextStep });

/** The next thing to do on the route, or null when everything is done. */
const findNextStep = (): IStep | null => {
	const level = LEVELS.findIndex(
		(_level, index) => !LevelService.getLevel(index).passed,
	);
	if (level === -1) {
		return null;
	}

	const current = LevelService.getLevel(level);
	if (current.lesson) {
		const { number, words } = current.lesson;
		return {
			level,
			label: t`পাঠ ${formatNumber(number)}: ${toTitle(words[0].topic)}`,
			free: words.every(LessonService.isFree),
			start: () => startLesson(words),
		};
	}

	const task = TASKS.find(
		({ id }) => id !== "say" && current[id] && !state.done[`${level}:${id}`],
	);
	if (!task) {
		return null;
	}
	return {
		level,
		label: task.id === "story" ? t`গল্প: ${STORIES[level].title}` : task.label,
		free: false,
		start: () => LevelTask.startTask(level, task.id),
	};
};

const startNextStep = () => findNextStep()?.start();

export const JourneyService = {
	getPace,
	countLessonsLeft,
	startLesson,
	findNextStep,
	startNextStep,
};
