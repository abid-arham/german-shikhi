import { passage, verdict } from "../../components/german";
import { showReward } from "../../components/progress";
import { shareSign } from "../../components/shareSign";
import { sign } from "../../components/sign";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { goHome } from "../../lib/router";
import { show } from "../../lib/screen";
import { state } from "../../lib/store";
import { button, h } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import type { TExamAnswer, TExamQuestion } from "../exam/exam.interface";
import { ExamService } from "../exam/exam.service";
import { STARS } from "../lesson/lesson.constant";
import type {
	IKeyedQuestion,
	IMockPart,
	IMockSitting,
	TAnswers,
	TMockPaper,
} from "./mock.interface";
import { MockService } from "./mock.service";

interface IAnsweredQuestion extends IKeyedQuestion<TExamQuestion> {
	part: IMockPart;
}

const answerText = (question: TExamQuestion, given: TExamAnswer) => {
	const text = ExamService.isGap(question)
		? given
		: question[1][Number(given ?? -1)];
	return text || "—";
};

const mistakeSection = (
	{ task, question, key, part }: IAnsweredQuestion,
	given: TAnswers,
) => {
	const { text } = task;
	return h(
		"section",
		{ className: "question" },
		h("p", { className: "small", textContent: t`${part.bn} · ${task.part}` }),
		text ? passage(text) : null,
		text && task.plays
			? button("আবার শুনুন", () => say(text), {
					className: "soft",
					pic: "sound",
				})
			: null,
		h("p", { className: "prompt", textContent: question[0] }),
		h("p", {
			textContent: t`আপনার উত্তর: ${answerText(question, given[key])}`,
		}),
		verdict(true, t`সঠিক উত্তর: ${ExamService.solutionOf(question)}`),
	);
};

const showMistakes = (mistakes: IAnsweredQuestion[], given: TAnswers) =>
	show(
		h("h1", { textContent: "ভুলগুলো" }),
		...mistakes.map((item) => mistakeSection(item, given)),
		button("ঠিক আছে", goHome, { className: "main" }),
	);

const partScore = ({ icon, bn }: IMockPart, raw: number) =>
	h(
		"div",
		{ className: "card score" },
		h("span", { textContent: t`${icon} ${bn}` }),
		h("b", {
			textContent: `${formatNumber(MockService.toExamPoints(raw))}/২৫`,
		}),
	);

/** Keeps the best result and ends the sitting. showReward() saves it. */
const finishSitting = (sitting: IMockSitting, points: number) => {
	state.mockBest = Math.max(state.mockBest ?? 0, points);
	state.mockTaken = sitting.paper + 1;
	delete state.mock;
};

const showResult = (sitting: IMockSitting, paper: TMockPaper) => {
	const { given, marks } = sitting;
	const { parts, points, passed } = MockService.getScore(paper, given, marks);
	const questions: IAnsweredQuestion[] = paper.flatMap((part, index) =>
		MockService.getExamQuestions(part, index).map((item) => ({
			...item,
			part,
		})),
	);
	const mistakes = questions.filter(
		({ question, key }) => !ExamService.isRight(question, given[key]),
	);
	finishSitting(sitting, points);
	showReward({
		stars: questions.length - mistakes.length + STARS.mockDone,
		title: passed ? "পাস!" : "আরেকটু প্রস্তুতি দরকার",
		picture: sign(`${points} / 100`, "মক পরীক্ষার ফল", "drop"),
		lines: [
			passed
				? t`আসল পরীক্ষাতেও ${formatNumber(MockService.PASS_POINTS)} পেলেই পাস।`
				: t`পাস করতে ${formatNumber(MockService.PASS_POINTS)} লাগবে।`,
		],
		buttons: [
			...paper.map((part, index) => partScore(part, parts[index])),
			h("p", {
				className: "note",
				textContent:
					"মেসেজ আর বলার নম্বর আপনার নিজের দেওয়া, তাই আসল পরীক্ষার ফল আলাদা হতে পারে।",
			}),
			mistakes.length
				? button(
						t`ভুলগুলো দেখুন (${formatNumber(mistakes.length)})`,
						() => showMistakes(mistakes, given),
						{ className: "soft" },
					)
				: null,
			passed
				? button(
						"বন্ধুদের জানান",
						() => shareSign("Berlin", t`মক পরীক্ষায় ${formatNumber(points)}/১০০`),
						{ className: "soft", pic: "share" },
					)
				: null,
			button("ঠিক আছে", goHome, { className: "main" }),
		],
	});
};

export const MockResultPage = { showResult };
