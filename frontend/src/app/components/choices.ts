import { withKey } from "../lib/shortcuts";
import { h } from "../utils/dom";

interface IChoicesOptions<T> {
	options: readonly T[];
	labelOf: (option: T) => string;
	isRight: (option: T) => boolean;
	onPick: (option: T, right: boolean) => void;
	/** Says that every label is German, also single letters and names. */
	isGerman?: boolean;
}

/** Answers to choose from. The first tap counts: it shows the right one, and the wrong one if that was picked. */
export const choiceButtons = <T>({
	options,
	labelOf,
	isRight,
	onPick,
	isGerman = false,
}: IChoicesOptions<T>) => {
	const pick = (picked: T, at: number) => {
		buttons.forEach((choice, index) => {
			choice.disabled = true;
			if (isRight(options[index])) {
				choice.className = "right";
			}
		});
		if (!isRight(picked)) {
			buttons[at].className = "wrong";
		}
		onPick(picked, isRight(picked));
	};
	const buttons = options.map((option, at) =>
		withKey(
			h("button", {
				type: "button",
				className: "soft",
				textContent: labelOf(option),
				onclick: () => pick(option, at),
				...(isGerman ? { lang: "de" } : {}),
			}),
			String(at + 1),
		),
	);
	return buttons;
};
