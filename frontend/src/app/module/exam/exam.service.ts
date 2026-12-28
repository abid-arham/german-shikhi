import { ExerciseService } from "../exercise/exercise.service";
import type {
	TExamAnswer,
	TExamQuestion,
	TGapQuestion,
} from "./exam.interface";

const isGap = (question: TExamQuestion): question is TGapQuestion =>
	typeof question[1] === "string";

const isRight = (question: TExamQuestion, given: TExamAnswer) => {
	if (isGap(question)) {
		return (
			ExerciseService.checkTyped(String(given ?? ""), question[1]) === "right"
		);
	}
	return given === question[2];
};

const solutionOf = (question: TExamQuestion) =>
	isGap(question) ? question[1] : question[1][question[2]];

export const ExamService = { isGap, isRight, solutionOf };
