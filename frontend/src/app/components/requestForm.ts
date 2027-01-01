import { ApiError } from "../lib/api";
import { REFUSALS } from "../module/ticket/ticket.data";
import { toLatinDigits } from "../utils/digits";
import type { TProps } from "../utils/dom";
import { h } from "../utils/dom";

export interface IField {
	label: HTMLLabelElement;
	input: HTMLInputElement;
	/** The text typed, with Bangla digits as 0 to 9. */
	getValue: () => string;
}

interface IRequestFormOptions {
	submitLabel: string;
	fields?: IField[];
	/** Where waiting and refusals are shown. */
	answer: HTMLElement;
	send: () => Promise<void>;
	className?: string;
}

export const field = (label: string, props: TProps<"input">): IField => {
	const input = h("input", { required: true, autocomplete: "off", ...props });
	return {
		label: h("label", {}, h("span", { textContent: label }), input),
		input,
		getValue: () => toLatinDigits(input.value.trim()),
	};
};

/** A form that waits for the backend and explains a refusal in Bangla. */
export const requestForm = ({
	submitLabel,
	fields = [],
	answer,
	send,
	className = "main",
}: IRequestFormOptions) => {
	const submit = h("button", {
		type: "submit",
		className,
		textContent: submitLabel,
	});
	const onsubmit = async (event: SubmitEvent) => {
		event.preventDefault();
		submit.disabled = true;
		answer.replaceChildren(
			h("p", { className: "hint", textContent: "একটু অপেক্ষা করুন…" }),
		);
		try {
			await send();
			answer.replaceChildren();
		} catch (error) {
			const code = error instanceof ApiError ? error.code : "server";
			answer.replaceChildren(
				h("p", {
					className: "note",
					textContent: REFUSALS[code] ?? REFUSALS.server,
				}),
			);
		} finally {
			submit.disabled = false;
		}
	};
	return h(
		"form",
		{ className: "list", onsubmit },
		...fields.map(({ label }) => label),
		submit,
	);
};
