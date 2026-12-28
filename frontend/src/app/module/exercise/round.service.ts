import { progressLine } from "../../components/progress";
import { beginSession } from "../../lib/router";
import { cleanUp } from "../../lib/session";
import { TicketService } from "../ticket/ticket.service";
import type { IRoundOptions } from "./exercise.interface";

interface IRound {
	total: number;
	right: number;
	countLeft: () => number;
	next: () => void;
}

let round: IRound = { total: 0, right: 0, countLeft: () => 0, next: () => {} };

/** Starts a game or test over the current page. */
const startRound = <Q>({
	questions,
	showQuestion,
	showResult,
	showIntro,
	free = false,
}: IRoundOptions<Q>) => {
	if (!free && TicketService.needsTicket()) {
		return;
	}
	const queue = [...questions];
	const current: IRound = {
		total: queue.length,
		right: 0,
		countLeft: () => queue.length,
		next: () => {
			const question = queue.shift();
			if (question !== undefined) {
				showQuestion(question);
				return;
			}
			cleanUp();
			showResult({ right: current.right, total: current.total });
		},
	};
	round = current;
	beginSession();
	if (showIntro) {
		showIntro();
	} else {
		current.next();
	}
};

/** The next question, or the result after the last one. */
const nextQuestion = () => round.next();

const countRight = () => {
	round.right += 1;
};

const isLastQuestion = () => round.countLeft() === 0;

const roundProgress = (label: string) =>
	progressLine(label, round.total - round.countLeft(), round.total).line;

export const RoundService = {
	startRound,
	nextQuestion,
	countRight,
	isLastQuestion,
	roundProgress,
};
