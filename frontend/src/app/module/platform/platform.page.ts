// What stands beside a task on wide screens. On phones the style sheet hides all of it.
import { stats } from "../../components/progress";
import { scenery } from "../../components/scenery";
import { sign } from "../../components/sign";
import { setProgress, setSurroundings } from "../../lib/screen";
import { state } from "../../lib/store";
import { articleOf } from "../../utils/article";
import type { TChild } from "../../utils/dom";
import { h } from "../../utils/dom";
import { toBangla } from "../../utils/format";
import { LEVELS } from "../level/level.data";
import type { IWord } from "../level/level.interface";
import { LevelService } from "../level/level.service";
import type {
	IExamPart,
	IScoreBoard,
	ISheetItem,
	IWordBoard,
} from "./platform.interface";
import { PlatformService } from "./platform.service";

const card = (title: string, ...children: TChild[]) =>
	h(
		"section",
		{ className: "card list" },
		h("h2", { textContent: title }),
		...children,
	);

const townCard = (level: number) => {
	const { town, title, fact } = LEVELS[level];
	const { words } = LevelService.getLevel(level);
	const learned = words.filter((word) => state.cards[word.de]).length;
	const bar = h("progress", { value: learned, max: words.length });
	bar.setAttribute("aria-label", "এই শহরের শেখা শব্দ");
	return [
		sign(town, `লেভেল ${toBangla(level + 1)} · ${title}`),
		card(
			"এই শহরের শব্দ",
			bar,
			h("p", {
				textContent: `${toBangla(words.length)}টির মধ্যে ${toBangla(learned)}টি শেখা`,
			}),
			stats(),
		),
		h("p", { className: "small", textContent: fact }),
	];
};

/** The town on the left, and what the task keeps count of on the right. */
const showPlatform = (
	level = PlatformService.getCurrentLevel(),
	beside?: HTMLElement,
) => {
	setProgress(0);
	setSurroundings({
		scenery: scenery(PlatformService.getTownsInView(level)),
		left: () => townCard(level),
		right: beside && (() => [beside]),
	});
};

/** The mock exam: its parts on the left, and the answer sheet on the right while one is being written. */
const showExamPlatform = (
	parts: IExamPart[],
	current: number,
	sheet?: () => TChild[],
) => {
	setProgress(current / parts.length);
	setSurroundings({
		scenery: scenery(PlatformService.getTownsInView(LEVELS.length - 1)),
		left: () => [
			sign(LevelService.townAfter(LEVELS.length - 1), "মক পরীক্ষা"),
			card(
				"পরীক্ষার অংশ",
				h(
					"ol",
					{ className: "board" },
					...parts.map(({ icon, bn, name, minutes }, index) =>
						h(
							"li",
							{
								className:
									index < current ? "good" : index === current ? "now" : "",
							},
							h("span", { textContent: icon }),
							h(
								"span",
								{},
								h("b", { textContent: `${bn} (${name})` }),
								h("small", { textContent: `${toBangla(minutes)} মিনিট` }),
							),
						),
					),
				),
			),
		],
		right: sheet,
	});
};

/** Which questions of the paper are answered. A click goes to the question. */
const answerSheet = (items: ISheetItem[]) =>
	card(
		"উত্তরপত্র",
		h(
			"ol",
			{ className: "marks" },
			...items.map(({ label, isAnswered, goTo }) => {
				const item = h("button", {
					type: "button",
					className: isAnswered ? "good" : "",
					textContent: label,
					onclick: goTo,
				});
				item.setAttribute(
					"aria-label",
					`প্রশ্ন ${label}, ${isAnswered ? "উত্তর দেওয়া হয়েছে" : "উত্তর বাকি"}`,
				);
				return h("li", {}, item);
			}),
		),
		h("p", {
			textContent: `${toBangla(items.length)}টির মধ্যে ${toBangla(items.filter(({ isAnswered }) => isAnswered).length)}টির উত্তর দেওয়া`,
		}),
	);

const COVERED = "• • •";

const wordBoard = (title: string, words: IWord[]): IWordBoard => {
	const rows = new Map(
		words.map((word) => {
			const german = h("b", { lang: "de", textContent: COVERED });
			const row = h(
				"li",
				{},
				h("span", { textContent: word.pic }),
				h("span", {}, german, h("small", { textContent: word.bn })),
			);
			return [word, { row, german }] as const;
		}),
	);

	const set = (word: IWord, kind: string, isCovered: boolean) => {
		const line = rows.get(word);
		if (line) {
			line.row.className = kind;
			line.german.textContent = isCovered ? COVERED : word.de;
			line.german.className = isCovered ? "" : articleOf(word.de);
		}
	};

	return {
		element: card(
			title,
			h(
				"ul",
				{ className: "board" },
				...[...rows.values()].map(({ row }) => row),
			),
		),
		meet: (word) => set(word, "", false),
		cover: () => {
			for (const word of words) {
				set(word, "", true);
			}
		},
		mark: (word, remembered) =>
			set(word, remembered ? "good" : "again", !remembered),
	};
};

const scoreBoard = (total: number): IScoreBoard => {
	const answers: boolean[] = [];
	const marks = Array.from({ length: total }, (_, index) =>
		h("li", { textContent: toBangla(index + 1) }),
	);
	const summary = h("p", { textContent: "কোনটি ঠিক, কোনটি ভুল, এখানে দেখাবে" });
	return {
		element: card(
			"আপনার উত্তর",
			h("ol", { className: "marks" }, ...marks),
			summary,
		),
		mark: (right) => {
			const mark = marks[answers.length];
			if (!mark) {
				return;
			}
			mark.className = right ? "good" : "again";
			answers.push(right);
			const good = answers.filter(Boolean).length;
			summary.textContent = `${toBangla(good)}টি ঠিক, ${toBangla(answers.length - good)}টি ভুল`;
		},
	};
};

export const PlatformPage = {
	showPlatform,
	showExamPlatform,
	answerSheet,
	wordBoard,
	scoreBoard,
	card,
};
