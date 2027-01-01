import { sayRow } from "../../components/german";
import { t, toTitle } from "../../language/language";
import { setLayout, show } from "../../lib/screen";
import { state } from "../../lib/store";
import { articleOf } from "../../utils/article";
import { button, h } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { InsightPage } from "../insight/insight.page";
import { LessonService } from "../lesson/lesson.service";
import { LEVELS, WORDS } from "../level/level.data";
import type { ILevel, IWord } from "../level/level.interface";
import { LevelService } from "../level/level.service";
import { TicketService } from "../ticket/ticket.service";
import type { IWordFilter } from "./word.interface";

const wordRow = ({ de, bn, pic }: IWord) => sayRow(de, bn, pic);

const wordCard = (words: IWord[]) =>
	h("div", { className: "card", style: "padding: 0" }, ...words.map(wordRow));

/** A level's words, listed once it's opened. */
const levelWords = ({ icon, title }: ILevel, level: number) => {
	const { words } = LevelService.getLevel(level);
	const box = h(
		"details",
		{},
		h("summary", {
			textContent: t`${icon} ${toTitle(title)} (${formatNumber(words.length)}টি)`,
		}),
	);
	box.addEventListener("toggle", () => box.append(...words.map(wordRow)), {
		once: true,
	});
	return box;
};

const findWords = (words: IWord[], text: string) =>
	words.filter(
		({ de, bn }) =>
			de.toLowerCase().includes(text) ||
			t(bn).toLowerCase().includes(text) ||
			bn.includes(text),
	);

const isLearned = ({ de }: IWord) => Boolean(state.cards[de]);

const FILTERS: IWordFilter[] = [
	{ label: "সব শব্দ", has: () => true },
	{ label: "যা শিখেছি", has: isLearned },
	{ label: "যা ভুলে গেছি", has: ({ de }) => state.cards[de]?.box < 0 },
	{ label: "যা শেখা বাকি", has: (word) => !isLearned(word) },
	{ label: "der", has: ({ de }) => articleOf(de) === "der" },
	{ label: "die", has: ({ de }) => articleOf(de) === "die" },
	{ label: "das", has: ({ de }) => articleOf(de) === "das" },
];

/** Every word of the course, to look up and hear. */
const renderWords = () => {
	const isPaid = TicketService.isPaid();
	// What you've learned stays yours, also without a ticket.
	const open = WORDS.filter(
		(word) => isPaid || isLearned(word) || LessonService.isFree(word),
	);
	const results = h("div", { className: "list" });
	let [filter] = FILTERS;

	const notFoundText = (text: string) => {
		if (!text) {
			return "এখানে এখন কোনো শব্দ নেই।";
		}
		return isPaid ? "এই শব্দটি এই তালিকায় নেই।" : "আপনার শেখা শব্দের মধ্যে এটি নেই।";
	};
	const showFound = (text: string) => {
		const found = findWords(open.filter(filter.has), text);
		results.replaceChildren(
			found.length
				? wordCard(found)
				: h("p", { className: "hint", textContent: notFoundText(text) }),
		);
	};
	const showAll = () => {
		if (isPaid) {
			results.replaceChildren(...LEVELS.map(levelWords));
			return;
		}
		results.replaceChildren(
			wordCard(open),
			button("সব শব্দ খুলুন", TicketService.needsTicket, {
				className: "main",
				pic: "ticket",
			}),
		);
	};
	const update = () => {
		const text = search.value.trim().toLowerCase();
		if (text || filter !== FILTERS[0]) {
			showFound(text);
		} else {
			showAll();
		}
	};

	const search = h("input", {
		type: "search",
		name: "search",
		placeholder: "জার্মান বা বাংলায় খুঁজুন",
		oninput: update,
	});
	search.setAttribute("aria-label", t("শব্দ খুঁজুন"));

	const choose = (chosen: IWordFilter) => {
		filter = chosen;
		filterButtons.forEach((choice, index) => {
			const isPicked = FILTERS[index] === chosen;
			choice.className = isPicked ? "picked" : "soft";
			choice.ariaPressed = String(isPicked);
		});
		update();
	};
	const filterButtons = FILTERS.map((option) =>
		h(
			"button",
			{ type: "button", onclick: () => choose(option) },
			h("span", {
				className: articleOf(`${option.label} `),
				textContent: option.label,
			}),
			h("small", { textContent: formatNumber(open.filter(option.has).length) }),
		),
	);
	choose(filter);

	show(
		h(
			"div",
			{ className: "side" },
			h("h1", { textContent: "শব্দের খাতা" }),
			h("p", {
				textContent: t`${formatNumber(WORDS.length)}টি A1 শব্দ। চাপ দিলে উচ্চারণ শুনবেন।`,
			}),
			h("div", { className: "filters" }, ...filterButtons),
		),
		h("div", { className: "side" }, search, results),
		h(
			"div",
			{ className: "side" },
			InsightPage.wordOfDayCard(),
			InsightPage.progressCard(),
			InsightPage.reviewCard(),
			InsightPage.missedCard(),
		),
	);
	setLayout("columns");
};

export const WordPage = { renderWords };
