import { germanAnswer } from "../../components/answerInput";
import { choiceButtons } from "../../components/choices";
import { listenButtons, passage, verdict } from "../../components/german";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { show } from "../../lib/screen";
import { button, h, showNext, statusBox } from "../../utils/dom";
import { shuffle } from "../../utils/shuffle";
import { RoundService } from "../exercise/round.service";
import { LevelResult } from "../level/level.result";
import { EXAM } from "./exam.data";
import type { IExamTask, TExamQuestion } from "./exam.interface";
import { ExamService } from "./exam.service";

interface IExamCard {
	task: IExamTask;
	question: TExamQuestion;
	isFirst: boolean;
}

/** Richtig/Falsch and a/b keep their order. */
const orderOf = (choices: string[]) => {
	const order = choices.map((_choice, index) => index);
	return choices.length >= 3 ? shuffle(order) : order;
};

const taskText = ({ text, listen }: IExamTask) => {
	if (!text) {
		return null;
	}
	return listen
		? h("div", { className: "list" }, listenButtons(text))
		: passage(text);
};

const showExamQuestion = ({ task, question, isFirst }: IExamCard) => {
	const { part, intro, text = "", listen } = task;
	const end = h("div", { className: "end" });
	const feedback = statusBox();
	const shownText = taskText(task);

	const showFeedback = (right: boolean) => {
		if (right) {
			RoundService.countRight();
		}
		feedback.replaceChildren(
			verdict(
				right,
				right ? "ঠিক!" : t`সঠিক উত্তর: ${ExamService.solutionOf(question)}`,
			),
			...(listen ? [h("p"), passage(text)] : []), // after answering, show what was said
		);
		showNext(end, button("পরের প্রশ্ন", RoundService.nextQuestion));
	};

	const answerArea = () => {
		if (ExamService.isGap(question)) {
			const { input, keys, check } = germanAnswer(question[0], (typed) =>
				showFeedback(ExamService.isRight(question, typed)),
			);
			end.append(check);
			return [input, keys];
		}
		const [, choices] = question;
		const buttons = choiceButtons({
			options: orderOf(choices),
			labelOf: (index) => choices[index],
			isRight: (index) => ExamService.isRight(question, index),
			onPick: (_index, right) => showFeedback(right),
			isGerman: true,
		});
		return [h("div", { className: "list" }, ...buttons)];
	};

	show(
		RoundService.roundProgress(part),
		h("p", { className: "hint", textContent: intro }),
		shownText,
		h("p", { className: "prompt", textContent: question[0] }),
		...answerArea(),
		feedback,
		end,
	);
	if (listen && isFirst) {
		say(text, { onfail: () => shownText?.replaceChildren(passage(text)) });
	}
};

/** Exam practice: short tasks in the format of the Goethe A1 parts this level trains. */
const startExamPractice = (level: number) =>
	RoundService.startRound({
		level,
		questions: EXAM[level].flatMap((task) =>
			task.questions.map((question, index) => ({
				task,
				question,
				isFirst: index === 0,
			})),
		),
		showQuestion: showExamQuestion,
		showResult: (result) => LevelResult.showTaskDone(level, "exam", result),
	});

export const ExamPage = { startExamPractice };
