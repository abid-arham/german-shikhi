import { choiceButtons } from "../../components/choices";
import { german, listenButtons } from "../../components/german";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { show } from "../../lib/screen";
import { button, h, showNext } from "../../utils/dom";
import { ReviewService } from "../lesson/review.service";
import { LevelResult } from "../level/level.result";
import { LevelService } from "../level/level.service";
import type { IWordQuestion } from "./exercise.interface";
import { ExerciseService } from "./exercise.service";
import { RoundService } from "./round.service";

const showWordQuestion =
	(label: string) =>
	({ word, kind, choices }: IWordQuestion) => {
		const isListening = kind === "listen";
		const end = h("div", { className: "end" });
		const prompt = h(
			"div",
			{ className: "list" },
			h("div", {
				className: "pic",
				textContent: isListening ? "🎧" : word.pic,
			}),
			isListening
				? listenButtons(word.de)
				: h("p", { className: "bn", textContent: word.bn }),
		);
		const buttons = choiceButtons({
			options: choices,
			labelOf: (choice) =>
				isListening ? t`${choice.pic}  ${choice.bn}` : choice.de,
			isRight: (choice) => choice === word,
			onPick: (_choice, right) => {
				if (right) {
					RoundService.countRight();
				} else {
					ReviewService.saveAnswer(word, false); // a missed word comes back in reviews
				}
				if (isListening) {
					prompt.replaceChildren(german(word.de), listenButtons(word.de));
				}
				say(word.de);
				showNext(end, button("পরের প্রশ্ন", RoundService.nextQuestion));
			},
		});
		show(
			RoundService.roundProgress(label),
			prompt,
			h("p", {
				className: "hint",
				textContent: isListening ? "কী শুনলেন? মানেটি বাছুন।" : "জার্মানে কোনটি?",
			}),
			h("div", { className: "list" }, ...buttons),
			end,
		);
		if (isListening) {
			say(word.de, {
				onfail: () =>
					prompt.replaceChildren(
						german(word.de),
						h("p", {
							className: "note",
							textContent: "শব্দ শোনানো যাচ্ছে না, তাই লেখাটি দেখানো হচ্ছে।",
						}),
					),
			});
		}
	};

/** The listening game: hear the word, pick its meaning. */
const startListening = (level: number) =>
	RoundService.startRound({
		level,
		questions: ExerciseService.createWordQuestions(
			LevelService.getLevel(level).words,
			["listen"],
		),
		showQuestion: showWordQuestion("শুনে বাছুন"),
		showResult: (result) => LevelResult.showTaskDone(level, "listen", result),
	});

/** The level test: half reading, half listening. */
const startLevelTest = (level: number): void =>
	RoundService.startRound({
		level,
		questions: ExerciseService.createWordQuestions(
			LevelService.getLevel(level).words,
			["read", "listen"],
		),
		showQuestion: showWordQuestion("লেভেল পরীক্ষা"),
		showResult: (result) =>
			LevelResult.showTestDone(level, result, () => startLevelTest(level)),
	});

export const ChoicePage = { startListening, startLevelTest };
