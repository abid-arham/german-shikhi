import { state } from "../../lib/store";
import type { TExamQuestion } from "../exam/exam.interface";
import { ExamService } from "../exam/exam.service";
import { PAPERS } from "./mock.data";
import type {
	IKeyedQuestion,
	IMockPart,
	IMockScore,
	IMockSitting,
	ISelfMarkedQuestion,
	TAnswers,
	TMarks,
	TMockPaper,
	TMockQuestion,
} from "./mock.interface";

/** Of 100 points, as in the Goethe exam. */
const PASS_POINTS = 60;
const PART_POINTS = 15;

const isSelfMarked = (
	question: TMockQuestion,
): question is ISelfMarkedQuestion => !Array.isArray(question);

/** A part's questions in order, each with the key its answer is saved under. */
const getQuestions = (part: IMockPart, partIndex: number): IKeyedQuestion[] =>
	part.tasks.flatMap((task, taskIndex) =>
		task.questions.map((question, index) => ({
			task,
			question,
			key: `${partIndex}.${taskIndex}.${index}`,
		})),
	);

/** The questions that the app marks. */
const getExamQuestions = (part: IMockPart, partIndex: number) =>
	getQuestions(part, partIndex).filter(
		(item): item is IKeyedQuestion<TExamQuestion> =>
			!isSelfMarked(item.question),
	);

/** The questions that the learner marks. */
const getSelfMarkedQuestions = (part: IMockPart, partIndex: number) =>
	getQuestions(part, partIndex).filter(
		(item): item is IKeyedQuestion<ISelfMarkedQuestion> =>
			isSelfMarked(item.question),
	);

const messageKey = (partIndex: number, taskIndex: number) =>
	`${partIndex}.${taskIndex}.write`;

/** Each part is worth 15 raw points, which count as 25 of the 100. */
const getScore = (
	paper: TMockPaper,
	given: TAnswers,
	marks: TMarks,
): IMockScore => {
	const pointsOf = ({ question, key }: IKeyedQuestion) =>
		isSelfMarked(question)
			? question.max * (marks[key] ?? 0)
			: Number(ExamService.isRight(question, given[key]));

	const parts = paper.map((part, index) =>
		getQuestions(part, index).reduce((sum, item) => sum + pointsOf(item), 0),
	);
	const raw = parts.reduce((sum, points) => sum + points, 0);
	const points = Math.round((raw / (PART_POINTS * paper.length)) * 100);
	return { parts, points, passed: points >= PASS_POINTS };
};

/** A part's raw points as points out of 25. */
const toExamPoints = (raw: number) =>
	Math.round((raw / PART_POINTS) * 250) / 10;

/** The exam that has begun, or a new one. A retake gets the next paper. */
const getSitting = (): IMockSitting => {
	if (state.mock) {
		state.mock.paper ??= 0; // exams begun before there was a second paper
		return state.mock;
	}
	const taken = state.mockTaken ?? (state.mockBest === undefined ? 0 : 1);
	return {
		paper: taken % PAPERS.length,
		part: 0,
		endsAt: null,
		marking: false,
		late: false,
		given: {},
		plays: {},
		marks: {},
	};
};

export const MockService = {
	PASS_POINTS,
	isSelfMarked,
	getQuestions,
	getExamQuestions,
	getSelfMarkedQuestions,
	messageKey,
	getScore,
	toExamPoints,
	getSitting,
};
