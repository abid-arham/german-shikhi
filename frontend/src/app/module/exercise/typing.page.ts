import { germanAnswer } from "../../components/answerInput";
import { german, verdict } from "../../components/german";
import { say } from "../../lib/player";
import { show } from "../../lib/screen";
import { articleOf } from "../../utils/article";
import { button, h, showNext, statusBox } from "../../utils/dom";
import { ReviewService } from "../lesson/review.service";
import type { IWord } from "../level/level.interface";
import { LevelResult } from "../level/level.result";
import { LevelService } from "../level/level.service";
import type { TTypedResult } from "./exercise.interface";
import { ExerciseService } from "./exercise.service";
import { RoundService } from "./round.service";

const MESSAGES: Record<TTypedResult, string> = {
	right: "ঠিক!",
	article: "শব্দ ঠিক, কিন্তু der / die / das ভুল।",
	wrong: "হয়নি। সঠিক উত্তর:",
};

const showWord = (word: IWord) => {
	const feedback = statusBox();
	const { input, keys, check } = germanAnswer("জার্মানে লিখুন", (typed) => {
		const result = ExerciseService.checkTyped(typed, word.de);
		if (result === "right") {
			RoundService.countRight();
		} else {
			ReviewService.saveAnswer(word, false);
		}
		feedback.replaceChildren(
			verdict(result === "right", MESSAGES[result], german(word.de)),
		);
		say(word.de);
		showNext(end, button("পরের শব্দ", RoundService.nextQuestion));
	});
	const end = h("div", { className: "end" }, check);
	show(
		RoundService.roundProgress("লিখে দেখুন"),
		h("div", { className: "pic", textContent: word.pic }),
		h("p", { className: "bn", textContent: word.bn }),
		h("p", {
			className: "hint",
			textContent: articleOf(word.de)
				? "জার্মানে লিখুন, der / die / das সহ।"
				: "জার্মানে লিখুন।",
		}),
		input,
		keys,
		feedback,
		end,
	);
	input.focus();
};

/** Typing practice: see the picture and meaning, type the German. */
const startTyping = (level: number) =>
	RoundService.startRound({
		level,
		questions: ExerciseService.sample(LevelService.getLevel(level).words),
		showQuestion: showWord,
		showResult: (result) => LevelResult.showTaskDone(level, "type", result),
	});

export const TypingPage = { startTyping };
