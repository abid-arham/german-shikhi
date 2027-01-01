import { numberAnswer } from "../../components/answerInput";
import { german, listenButtons, verdict } from "../../components/german";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { show } from "../../lib/screen";
import { button, h, showNext, statusBox } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { numberInGerman, typedNumber } from "../../utils/number";
import { shuffle } from "../../utils/shuffle";
import { RoundService } from "../exercise/round.service";
import { GAMES } from "./game.data";
import { GameResult } from "./game.result";

const SMALLEST = 13;
const LARGEST = 99;
const QUESTIONS = 10;

/** German says the ones before the tens. */
const orderHint = (value: number) => {
	const ones = value % 10;
	if (value <= 20 || !ones) {
		return null;
	}
	return h("p", {
		textContent: t`আগে ${formatNumber(ones)}, তারপর ${formatNumber(value - ones)}।`,
	});
};

const showNumber = (value: number) => {
	const text = numberInGerman(value);
	const feedback = statusBox();
	const { input, keys, check } = numberAnswer("সংখ্যাটি লিখুন", (typed) => {
		const right = typedNumber(typed) === value;
		if (right) {
			RoundService.countRight();
		}
		feedback.replaceChildren(
			verdict(
				right,
				t`${right ? "ঠিক!" : "হয়নি। সঠিক উত্তর:"} ${formatNumber(value)}`,
				german(text, "sentence"),
				orderHint(value),
			),
		);
		showNext(
			end,
			button(
				RoundService.isLastQuestion() ? "ফল দেখুন" : "পরের সংখ্যা",
				RoundService.nextQuestion,
			),
		);
	});
	const end = h("div", { className: "end" }, check);
	const heard = h("div", { className: "list" }, listenButtons(text));
	show(
		RoundService.roundProgress(GAMES.numbers.label),
		h("div", { className: "pic", textContent: GAMES.numbers.icon }),
		h("p", {
			className: "hint",
			textContent: "কোন সংখ্যা শুনলেন? যেমন ৪৭ বা 47 লিখুন।",
		}),
		heard,
		input,
		keys,
		feedback,
		end,
	);
	say(text, { onfail: () => heard.replaceChildren(german(text)) });
	input.focus();
};

const startNumbers = (): void => {
	const numbers = Array.from(
		{ length: LARGEST - SMALLEST + 1 },
		(_item, index) => index + SMALLEST,
	);
	RoundService.startRound({
		questions: shuffle(numbers).slice(0, QUESTIONS),
		showQuestion: showNumber,
		showResult: (result) =>
			GameResult.showGameOver("numbers", { ...result, restart: startNumbers }),
	});
};

export const NumberPage = { startNumbers };
