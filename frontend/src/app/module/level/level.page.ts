import { stats } from "../../components/progress";
import { sign, skylineOnSign } from "../../components/sign";
import { taskRow } from "../../components/taskRow";
import { t, toTitle } from "../../language/language";
import { go, goHome } from "../../lib/router";
import { setLayout, show } from "../../lib/screen";
import { button, h } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { JourneyService } from "../journey/journey.service";
import { STORIES } from "../story/story.data";
import { TicketService } from "../ticket/ticket.service";
import { LEVELS } from "./level.data";
import type { ILevelState, ITask } from "./level.interface";
import { LevelOffline } from "./level.offline";
import { LevelService } from "./level.service";
import { LevelTask } from "./level.task";
import { TASKS } from "./level.task.data";

const labelOf = (level: number, { id, icon, label }: ITask) => {
	const notes: Partial<Record<ITask["id"], string>> = {
		story: t`: ${STORIES[level].title}`,
		say: " (ঐচ্ছিক)",
		test: t` (${formatNumber(LevelService.PASS_SHARE * 100)}% লাগবে)`,
	};
	return t`${icon} ${label}${notes[id] ?? ""}`;
};

const lessonRows = (level: number, { lesson }: ILevelState) =>
	LEVELS[level].lessons.map(([topic], index) => {
		const number = index + 1;
		return taskRow(t`${formatNumber(number)}. ${toTitle(topic)}`, {
			done: !lesson || number < lesson.number,
			open: number === lesson?.number,
			onclick: () => JourneyService.startLesson(lesson?.words ?? []),
		});
	});

const lessonList = (level: number, current: ILevelState) => {
	const rows = lessonRows(level, current);
	if (current.lesson) {
		return [h("h2", { textContent: "পাঠ" }), ...rows];
	}
	return [
		h(
			"details",
			{},
			h("summary", { textContent: t`${formatNumber(rows.length)}টি পাঠ শেষ` }),
			h("div", { className: "list inside" }, ...rows),
		),
	];
};

/** One town: what it teaches, and its tasks in order. */
const showLevel = (level: number) => {
	const { town, title, fact, grammar, exam } = LEVELS[level];
	const current = LevelService.getLevel(level);
	if (TicketService.isPaid()) {
		LevelOffline.keepOffline(level);
	}
	show(
		h(
			"div",
			{ className: "side" },
			h(
				"header",
				{ className: "top" },
				button("যাত্রাপথ", goHome, { className: "plain", pic: "back" }),
				stats(),
			),
			skylineOnSign(
				town,
				sign(town, t`লেভেল ${formatNumber(level + 1)} · ${toTitle(title)}`),
			),
			h("p", { className: "center", textContent: fact }),
			h(
				"div",
				{ className: "card" },
				h("h2", { textContent: "ব্যাকরণ" }),
				h("p", { textContent: grammar }),
				button("পুরোটা পড়ুন", () => go(`#grammar-${level + 1}`), {
					className: "plain",
				}),
			),
			h(
				"div",
				{ className: "card" },
				h("h2", { textContent: "পরীক্ষার কোন অংশের প্রস্তুতি" }),
				h("p", { textContent: exam }),
			),
		),
		h(
			"section",
			{ className: "list" },
			...lessonList(level, current),
			h("h2", { textContent: "অনুশীলন" }),
			...TASKS.map((task) =>
				taskRow(labelOf(level, task), {
					done: LevelService.isTaskDone(level, task.id),
					open: current[task.id],
					again: task.again,
					onclick: () => LevelTask.startTask(level, task.id),
				}),
			),
		),
	);
	setLayout("wide");
};

/** Opens a level from its address. False if there's no such level, or it isn't open yet. */
const renderLevel = (number: string) => {
	const level = Number(number) - 1;
	if (!LEVELS[level] || !LevelService.getLevel(level).open) {
		return false;
	}
	showLevel(level);
	return true;
};

export const LevelPage = { renderLevel };
