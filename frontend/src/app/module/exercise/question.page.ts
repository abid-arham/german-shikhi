import { choiceButtons } from "../../components/choices";
import { verdict } from "../../components/german";
import { t } from "../../language/language";
import { show } from "../../lib/screen";
import { button, h, showNext, statusBox } from "../../utils/dom";
import { shuffle } from "../../utils/shuffle";
import type { TChoiceQuestion } from "./exercise.interface";
import { RoundService } from "./round.service";

const GAP = "___";

/** A question with three choices, and why the right one is right. Stories and grammar lessons end with these. */
const showChoiceQuestion =
	(label: string) =>
	([prompt, choices, answer, why]: TChoiceQuestion) => {
		const solution = choices[answer];
		const end = h("div", { className: "end" });
		const feedback = statusBox();
		const line = h("p", { className: "prompt center", textContent: prompt });
		const buttons = choiceButtons({
			options: shuffle(choices),
			labelOf: (choice) => choice,
			isRight: (choice) => choice === solution,
			onPick: (_choice, right) => {
				if (right) {
					RoundService.countRight();
				}
				if (prompt.includes(GAP)) {
					line.textContent = t(prompt).replace(GAP, solution);
				}
				feedback.replaceChildren(
					verdict(
						right,
						right ? "ঠিক!" : t`সঠিক উত্তর: ${solution}`,
						why ? h("p", { textContent: why }) : null,
					),
				);
				showNext(
					end,
					button(
						RoundService.isLastQuestion() ? "ফল দেখুন" : "পরের প্রশ্ন",
						RoundService.nextQuestion,
					),
				);
			},
		});
		show(
			RoundService.roundProgress(label),
			line,
			h("div", { className: "list" }, ...buttons),
			feedback,
			end,
		);
	};

export const QuestionPage = { showChoiceQuestion };
