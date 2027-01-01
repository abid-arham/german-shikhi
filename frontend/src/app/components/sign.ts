import { t } from "../language/language";
import type { TChild } from "../utils/dom";
import { h, svg } from "../utils/dom";
import { SKYLINES } from "./skyline.data";

/** A yellow German town sign. */
export const sign = (town: string, line: string, className = "") =>
	h(
		"div",
		{ className: `sign ${className}` },
		h("b", { lang: "de", textContent: town }),
		h("span", { textContent: line }),
	);

/** The sign you pass when leaving a town: the next town above, this one crossed out below. */
export const leavingSign = (nextTown: string, town: string) => {
	const element = h(
		"div",
		{ className: "sign leaving drop" },
		h("div", {}, h("b", { lang: "de", textContent: `↑ ${nextTown}` })),
		h("div", {}, h("b", { lang: "de", textContent: town })),
	);
	element.setAttribute("role", "img");
	element.setAttribute("aria-label", t`${town} পার হয়েছেন, সামনে ${nextTown}`);
	return element;
};

export const skyline = (town: string) =>
	svg("0 0 400 120", SKYLINES[town], "skyline");

/** The town's skyline, standing on its sign. */
export const skylineOnSign = (town: string, townSign: TChild) =>
	h("div", { className: "city" }, skyline(town), townSign);
