// Cards about the learner's own progress, shared by the pages in the menu.
import { german, listenButtons, sayRow } from "../../components/german";
import { t } from "../../language/language";
import { go } from "../../lib/router";
import { state } from "../../lib/store";
import type { TChild } from "../../utils/dom";
import { button, h } from "../../utils/dom";
import { formatDate, formatNumber } from "../../utils/format";
import { JourneyService } from "../journey/journey.service";
import { LessonPage } from "../lesson/lesson.page";
import { LessonService } from "../lesson/lesson.service";
import { ReviewService } from "../lesson/review.service";
import { LEVELS, WORDS } from "../level/level.data";
import { LevelService } from "../level/level.service";
import { PAPERS } from "../mock/mock.data";
import { MockService } from "../mock/mock.service";
import { TicketService } from "../ticket/ticket.service";
import { InsightService } from "./insight.service";

const MISSED_SHOWN = 5;

const card = (title: string, ...children: TChild[]) =>
	h(
		"section",
		{ className: "card list" },
		h("h2", { textContent: title }),
		...children,
	);

const count = (kind: string, amount: number, label: string) =>
	h(
		"li",
		{ className: kind },
		h("b", { textContent: formatNumber(amount) }),
		h("span", { textContent: label }),
	);

/** How many of the course's words are known, and how well. */
const progressCard = () => {
	const { strong, learning, missed } = InsightService.getMemory(
		WORDS,
		state.cards,
	);
	const learned = strong.length + learning.length + missed.length;
	const bar = h("progress", { value: learned, max: WORDS.length });
	bar.setAttribute("aria-label", t("শেখা শব্দ"));
	return card(
		"আপনার শব্দভান্ডার",
		bar,
		h("p", {
			textContent: t`${formatNumber(WORDS.length)}টির মধ্যে ${formatNumber(learned)}টি শেখা`,
		}),
		h(
			"ul",
			{ className: "memory" },
			count("strong", strong.length, "ভালো মনে আছে"),
			count("learning", learning.length, "শিখছেন"),
			count("missed", missed.length, "ভুলে গেছেন"),
		),
	);
};

/** One word a day, from the towns that are open. */
const wordOfDayCard = () => {
	const words = WORDS.filter((word) =>
		TicketService.isPaid()
			? LevelService.getLevel(word.level).open
			: LessonService.isFree(word),
	);
	const { de, bn, pic } = InsightService.getWordOfDay(words);
	return h(
		"section",
		{ className: "card list day" },
		h("h2", { textContent: "আজকের শব্দ" }),
		h("div", { className: "pic", textContent: pic }),
		german(de),
		h("p", { className: "bn", textContent: bn }),
		listenButtons(de),
	);
};

/** The words that are due, or when the next ones will be. */
const reviewCard = () => {
	const due = ReviewService.getDueWords(WORDS);
	if (due.length) {
		return card(
			"ঝালাই",
			h("p", {
				textContent: t`${formatNumber(due.length)}টি শব্দ ভুলে যাওয়ার আগে আবার দেখে নিন।`,
			}),
			button("ঝালাই শুরু করুন", () => LessonPage.startLesson({ due, fresh: [] }), {
				pic: "play",
			}),
		);
	}
	const next = InsightService.getNextReview(state.cards);
	return card(
		"ঝালাই",
		h("p", {
			textContent: next
				? t`আজ আর কিছু বাকি নেই। পরের ঝালাই ${formatDate(next)}।`
				: "শব্দ শেখার পর ভুলে যাওয়ার আগেই সেগুলো এখানে ফিরে আসবে।",
		}),
	);
};

/** The words missed last time, to hear again. Nothing if there are none. */
const missedCard = () => {
	const { missed } = InsightService.getMemory(WORDS, state.cards);
	if (!missed.length) {
		return null;
	}
	return card(
		"যে শব্দগুলো ভুলে গেছেন",
		h(
			"div",
			{ className: "rows" },
			...missed
				.slice(0, MISSED_SHOWN)
				.map(({ de, bn, pic }) => sayRow(de, bn, pic)),
		),
	);
};

/** What the mock exam is like, and how far it still is. */
const mockCard = () => {
	const passed = LEVELS.filter(
		(_level, level) => LevelService.getLevel(level).passed,
	).length;
	const isOpen = Boolean(state.mock) || !JourneyService.findNextStep();
	return card(
		"Goethe A1 মক পরীক্ষা",
		h(
			"ul",
			{ className: "parts" },
			...PAPERS[0].map(({ icon, bn, minutes }) =>
				h(
					"li",
					{},
					h("span", { textContent: icon }),
					h("b", { textContent: bn }),
					h("small", { textContent: t`${formatNumber(minutes)} মিনিট` }),
				),
			),
		),
		h("p", {
			textContent: t`১০০ পয়েন্টে ${formatNumber(MockService.PASS_POINTS)} পেলে পাস।${
				state.mockBest === undefined
					? ""
					: t` আপনার সেরা ${formatNumber(state.mockBest)}।`
			}`,
		}),
		isOpen
			? button(
					state.mock ? "পরীক্ষা চালিয়ে যান" : "মক পরীক্ষা দিন",
					() => go("#mock"),
					{ pic: "play" },
				)
			: h("p", {
					className: "small",
					textContent: t`${formatNumber(LEVELS.length)}টি শহর শেষ করলে খুলবে। আপনি শেষ করেছেন ${formatNumber(passed)}টি।`,
				}),
	);
};

export const InsightPage = {
	progressCard,
	wordOfDayCard,
	reviewCard,
	missedCard,
	mockCard,
};
