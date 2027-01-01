import { showReward } from "../../components/progress";
import { shareSign } from "../../components/shareSign";
import { leavingSign, skylineOnSign } from "../../components/sign";
import { t, toTitle } from "../../language/language";
import { leave, leaveAndStart, replaceWith } from "../../lib/router";
import { state } from "../../lib/store";
import { button } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import type { IRoundResult } from "../exercise/exercise.interface";
import { STARS } from "../lesson/lesson.constant";
import { LEVELS } from "./level.data";
import type { TTaskId } from "./level.interface";
import { LevelService } from "./level.service";
import { TASKS } from "./level.task.data";

const scoreText = ({ right, total }: IRoundResult) =>
	t`${formatNumber(right)}/${formatNumber(total)} ঠিক`;

const okButton = () => button("ঠিক আছে", leave, { className: "main" });

/** The end of a task: what it brought, and what it opens. */
const showTaskDone = (
	level: number,
	id: TTaskId,
	result: IRoundResult,
	next = okButton(),
) => {
	LevelService.markDone(level, id);
	const task = TASKS.find((item) => item.id === id);
	const isInLevel = LevelService.getLevel(level).open; // grammar can also be read ahead, from the practice page
	showReward({
		stars: result.right * STARS.correct,
		title: t`${task?.label}: শেষ!`,
		picture: task?.icon ?? "⭐",
		lines: [scoreText(result), isInLevel ? task?.opens : null],
		buttons: [next],
	});
};

const showTestFailed = (result: IRoundResult, retry: () => void) =>
	showReward({
		stars: result.right * STARS.correct,
		title: "আরেকবার চেষ্টা করুন",
		picture: "💪",
		lines: [
			scoreText(result),
			t`পাস করতে ${formatNumber(LevelService.answersToPass(result.total))}টি ঠিক লাগবে। ভুল শব্দগুলো ঝালাইয়ে আসবে।`,
		],
		buttons: [
			button("আবার পরীক্ষা দিন", () => leaveAndStart(retry), {
				className: "main",
			}),
			button("পরে দেব", leave, { className: "soft" }),
		],
	});

const showTestPassed = (level: number, result: IRoundResult) => {
	const isFirstTime = LevelService.markDone(level, "test");
	const { town } = LEVELS[level];
	const nextTown = LevelService.townAfter(level);
	const nextLevel = LEVELS[level + 1];
	showReward({
		stars: result.right * STARS.correct + (isFirstTime ? STARS.levelPassed : 0),
		title: t`${town} পার!`,
		picture: skylineOnSign(nextTown, leavingSign(nextTown, town)),
		lines: [
			scoreText(result),
			nextLevel
				? t`পরের শহর ${nextTown}: ${toTitle(nextLevel.title)}`
				: "সব লেভেল শেষ! Berlin-এ মক পরীক্ষা খুলে গেছে।",
		],
		buttons: [
			button(
				"বন্ধুদের জানান",
				() =>
					shareSign(
						town,
						t`${formatNumber(level + 1)}টি লেভেল পাস, ${formatNumber(state.stars)} তারা`,
					),
				{ className: "soft", pic: "share" },
			),
			button("যাত্রাপথে ফিরুন", () => replaceWith("#today"), {
				className: "main",
			}),
		],
	});
};

const showTestDone = (
	level: number,
	result: IRoundResult,
	retry: () => void,
) => {
	if (LevelService.isPassed(result.right, result.total)) {
		showTestPassed(level, result);
	} else {
		showTestFailed(result, retry);
	}
};

export const LevelResult = { scoreText, okButton, showTaskDone, showTestDone };
