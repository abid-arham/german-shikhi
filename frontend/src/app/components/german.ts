import { say } from "../lib/player";
import { withKey } from "../lib/shortcuts";
import { articleOf } from "../utils/article";
import type { TChild } from "../utils/dom";
import { button, h, icon } from "../utils/dom";

/** A German word or sentence, coloured by its article. */
export const german = (text: string, className = "") =>
	h("div", {
		className: `de ${articleOf(text)} ${className}`,
		lang: "de",
		textContent: text,
	});

export const listenButtons = (text: string) =>
	h(
		"div",
		{ className: "row" },
		withKey(
			button("শুনুন", () => say(text), { className: "soft", pic: "sound" }),
			"L",
		),
		withKey(
			button("ধীরে শুনুন", () => say(text, { slow: true }), {
				className: "soft",
				pic: "sound",
			}),
			"S",
		),
	);

/** A German text to read. */
export const passage = (text: string) =>
	h("p", { className: "passage", lang: "de", textContent: text });

/** Whether an answer was right, and what else to say about it. */
export const verdict = (right: boolean, text: string, ...more: TChild[]) =>
	h(
		"div",
		{ className: `verdict ${right ? "good" : ""}` },
		h("p", { className: "bn", textContent: text }),
		...more,
	);

/** A German text with its meaning, to tap and hear. */
export const sayRow = (text: string, meaning: string, picture?: string) =>
	h(
		"button",
		{ type: "button", className: "word", onclick: () => say(text) },
		picture ? h("span", { textContent: picture }) : null,
		h(
			"span",
			{},
			h("b", { className: articleOf(text), lang: "de", textContent: text }),
			h("small", { textContent: meaning }),
		),
		icon("sound"),
	);
