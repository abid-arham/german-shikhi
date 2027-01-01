import { t } from "../language/language";
import { button, h } from "../utils/dom";

interface ITypedAnswer {
	input: HTMLInputElement;
	keys: HTMLElement;
	check: HTMLButtonElement;
}

/** Many phone keyboards here have no German letters, so they are offered as buttons. */
export const umlautKeys = (input: HTMLInputElement | HTMLTextAreaElement) => {
	const type = (letter: string) => {
		input.setRangeText(
			letter,
			input.selectionStart ?? input.value.length,
			input.selectionEnd ?? input.value.length,
			"end",
		);
		input.focus();
	};
	return h(
		"div",
		{ className: "row keys" },
		...["ä", "ö", "ü", "ß"].map((letter) =>
			button(letter, () => type(letter), { className: "soft" }),
		),
	);
};

export const germanInput = (label: string) => {
	const input = h("input", {
		name: "answer",
		autocomplete: "off",
		autocapitalize: "off",
		spellcheck: false,
		lang: "de",
		enterKeyHint: "done",
	});
	input.setAttribute("autocorrect", "off");
	input.setAttribute("aria-label", t(label));
	return input;
};

/** An answer to type, with a check button. `onAnswer` gets the text once. */
const createAnswer = (
	input: HTMLInputElement,
	keys: HTMLElement,
	onAnswer: (typed: string) => void,
): ITypedAnswer => {
	const check = button("মিলিয়ে দেখুন", () => {
		if (!input.value.trim()) {
			input.focus();
			return;
		}
		input.disabled = true;
		keys.remove();
		check.remove();
		onAnswer(input.value);
	});
	input.onkeydown = (event) => {
		if (event.key === "Enter" && !input.disabled) {
			check.click();
		}
	};
	return { input, keys, check };
};

export const germanAnswer = (
	label: string,
	onAnswer: (typed: string) => void,
) => {
	const input = germanInput(label);
	return createAnswer(input, umlautKeys(input), onAnswer);
};

export const numberAnswer = (
	label: string,
	onAnswer: (typed: string) => void,
) => {
	const input = germanInput(label);
	input.inputMode = "numeric";
	return createAnswer(input, h("span", { hidden: true }), onAnswer);
};
