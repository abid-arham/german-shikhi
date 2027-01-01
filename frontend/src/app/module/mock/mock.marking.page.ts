import { passage } from "../../components/german";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { go } from "../../lib/router";
import { show } from "../../lib/screen";
import { save } from "../../lib/store";
import { button, h } from "../../utils/dom";
import { RECORDINGS } from "../sound/recording.data";
import type {
	IKeyedQuestion,
	IMockSitting,
	IMockTask,
	ISelfMarkedQuestion,
	TMockPaper,
} from "./mock.interface";
import { MockService } from "./mock.service";

const MARKS: [mark: number, label: string][] = [
	[1, "পুরো"],
	[0.5, "আংশিক"],
	[0, "হয়নি"],
];

const markButtons = (
	sitting: IMockSitting,
	key: string,
	onMark: () => void,
) => {
	const draw = () => {
		buttons.forEach((choice, index) => {
			const isPicked = sitting.marks[key] === MARKS[index][0];
			choice.className = isPicked ? "picked" : "soft";
			choice.ariaPressed = String(isPicked);
		});
	};
	const buttons = MARKS.map(([mark, label]) =>
		button(label, () => {
			sitting.marks[key] = mark;
			save();
			draw();
			onMark();
		}),
	);
	draw();
	return h("div", { className: "row" }, ...buttons);
};

const markingSection = (
	sitting: IMockSitting,
	{ question, key }: IKeyedQuestion<ISelfMarkedQuestion>,
	onMark: () => void,
) =>
	h(
		"section",
		{ className: "question" },
		h("p", { className: "prompt", textContent: question.ask }),
		passage(question.model),
		RECORDINGS.has(question.model)
			? button("নমুনা শুনুন", () => say(question.model), {
					className: "soft",
					pic: "sound",
				})
			: null,
		markButtons(sitting, key, onMark),
	);

const messageComparison = (
	sitting: IMockSitting,
	task: IMockTask,
	index: number,
) => {
	if (!task.write) {
		return [];
	}
	const own = sitting.given[MockService.messageKey(sitting.part, index)];
	return [
		h("h2", { textContent: "আপনার মেসেজ" }),
		passage(String(own ?? "").trim() || "—"),
		h("h2", { textContent: "নমুনা" }),
		passage(task.model ?? ""),
	];
};

/** The message and the speaking cards can't be marked by the app, so the learner marks them against a sample answer. */
const showMarking = (sitting: IMockSitting, paper: TMockPaper) => {
	const part = paper[sitting.part];
	const questions = MockService.getSelfMarkedQuestions(part, sitting.part);
	const done = button(
		"পরের ধাপ",
		() => {
			sitting.marking = false;
			sitting.part += 1;
			save();
			go("#mock");
		},
		{ className: "main" },
	);
	const update = () => {
		done.disabled = questions.some(
			({ key }) => sitting.marks[key] === undefined,
		);
	};
	update();
	show(
		h("h1", { textContent: t`${part.bn}: নিজে নম্বর দিন` }),
		sitting.late
			? h("p", {
					className: "note",
					textContent: "সময় শেষ, তাই উত্তরগুলো জমা হয়ে গেছে।",
				})
			: null,
		h("p", {
			textContent:
				"নমুনা উত্তরের সঙ্গে মিলিয়ে সৎভাবে নম্বর দিন। হুবহু এক হতে হবে না, অর্থ আর ব্যাকরণ ঠিক থাকলেই হলো।",
		}),
		...part.tasks.flatMap((task, index) =>
			messageComparison(sitting, task, index),
		),
		...questions.map((item) => markingSection(sitting, item, update)),
		done,
	);
};

export const MockMarkingPage = { showMarking };
