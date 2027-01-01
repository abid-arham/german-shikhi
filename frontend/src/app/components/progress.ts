import { t } from "../language/language";
import { hush } from "../lib/player";
import { leave } from "../lib/router";
import { setProgress, show } from "../lib/screen";
import { save, state } from "../lib/store";
import { dayOf, yesterdayOf } from "../utils/date";
import type { TChild } from "../utils/dom";
import { h, icon } from "../utils/dom";
import { formatNumber } from "../utils/format";
import { streakAfter } from "../utils/streak";

interface IReward {
	stars: number;
	title: string;
	/** An emoji, or something drawn. */
	picture: string | Element;
	lines: TChild[];
	buttons: TChild[];
}

/** Stars and the streak. A streak counts only if the last study day was today or yesterday. */
export const stats = () => {
	const now = Date.now();
	const alive =
		state.lastDay === dayOf(now) || state.lastDay === yesterdayOf(now);
	return h(
		"div",
		{ className: "stats" },
		h("span", { textContent: `⭐ ${formatNumber(state.stars)}`, title: "তারা" }),
		h("span", {
			textContent: t`🔥 ${formatNumber(alive ? state.streak : 0)} দিন`,
			title: "টানা কত দিন পড়েছেন",
		}),
	);
};

/** The line above a task: a way out, how far along it is, and what it is. The parts can be changed in place. */
export const progressLine = (label: string, done: number, total: number) => {
	const bar = h("progress", { value: done, max: total });
	bar.setAttribute("aria-label", t(label));
	setProgress(done / total);
	const exit = h(
		"button",
		{ type: "button", className: "soft round", onclick: leave },
		icon("close"),
	);
	exit.setAttribute("aria-label", t("বের হোন"));
	const count = h("span", {
		textContent: `${formatNumber(done)}/${formatNumber(total)}`,
	});
	const caption = h("span", {
		className: "small",
		style: "grid-column: 1 / -1",
		textContent: label,
	});
	return {
		line: h("div", { className: "progress" }, exit, bar, count, caption),
		bar,
		count,
		caption,
	};
};

/** Saves the stars and streak, then shows the result. */
export const showReward = ({
	stars,
	title,
	picture,
	lines,
	buttons,
}: IReward) => {
	hush();
	state.stars += stars;
	Object.assign(state, streakAfter(state, Date.now()));
	save();
	show(
		h(
			"header",
			{ className: "top" },
			h("span", {
				className: "title",
				textContent: `+${formatNumber(stars)} ⭐`,
			}),
			stats(),
		),
		typeof picture === "string"
			? h("div", { className: "pic", textContent: picture })
			: picture,
		h("h1", { className: "center", textContent: title }),
		...lines.map((line) =>
			typeof line === "string"
				? h("p", { className: "bn", textContent: line })
				: line,
		),
		h("div", { className: "end" }, ...buttons),
	);
};
