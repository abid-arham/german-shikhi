import { choiceButtons } from "../../components/choices";
import { listenButtons, verdict } from "../../components/german";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { show } from "../../lib/screen";
import { button, h, showNext, statusBox } from "../../utils/dom";
import { shuffle } from "../../utils/shuffle";
import { RoundService } from "../exercise/round.service";
import { LETTERS } from "../sound/sound.data";
import type { TLetter } from "../sound/sound.interface";
import { SoundService } from "../sound/sound.service";
import { GAMES, SIMILAR_LETTERS } from "./game.data";
import { GameResult } from "./game.result";

const QUESTIONS = 10;

const showLetter = ([letter, name]: TLetter) => {
	const text = SoundService.letterText(letter);
	const similar =
		SIMILAR_LETTERS.find((group) => group.includes(letter)) ?? letter;
	const end = h("div", { className: "end" });
	const feedback = statusBox();
	const buttons = choiceButtons({
		options: shuffle([...similar]),
		labelOf: (choice) => choice,
		isRight: (choice) => choice === letter,
		onPick: (_choice, right) => {
			if (right) {
				RoundService.countRight();
			}
			feedback.replaceChildren(verdict(right, t`${letter}: ${name}`));
			showNext(
				end,
				button(
					RoundService.isLastQuestion() ? "ফল দেখুন" : "পরের বর্ণ",
					RoundService.nextQuestion,
				),
			);
		},
		isGerman: true,
	});
	const heard = h("div", { className: "list" }, listenButtons(text));
	show(
		RoundService.roundProgress(GAMES.letters.label),
		h("div", { className: "pic", textContent: "👂" }),
		h("p", { className: "hint", textContent: "কোন বর্ণ শুনলেন?" }),
		heard,
		h("div", { className: "four" }, ...buttons),
		feedback,
		end,
	);
	say(text, {
		onfail: () =>
			heard.replaceChildren(
				h("p", {
					className: "note",
					textContent: t`শব্দ শোনানো যাচ্ছে না। বর্ণটির নাম: ${name}`,
				}),
			),
	});
};

const startLetters = (): void =>
	RoundService.startRound({
		questions: shuffle(LETTERS).slice(0, QUESTIONS),
		showQuestion: showLetter,
		showResult: (result) =>
			GameResult.showGameOver("letters", { ...result, restart: startLetters }),
	});

export const LetterPage = { startLetters };
