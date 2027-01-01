import config from "../../config";
import { t } from "../../language/language";
import { askToInstall, canInstall } from "../../lib/install";
import { go, goHome } from "../../lib/router";
import { setLayout, show } from "../../lib/screen";
import { state } from "../../lib/store";
import { button, foldedAnswer, h, icon, statusBox } from "../../utils/dom";
import { formatDate, formatNumber, toTaka } from "../../utils/format";
import { MOCK_EXAM_DAYS } from "../journey/journey.constant";
import { JourneyService } from "../journey/journey.service";
import { LessonService } from "../lesson/lesson.service";
import { DAILY_PRICE, TAX_NOTE } from "../subscription/subscription.data";
import { SubscriptionPage } from "../subscription/subscription.page";
import { PAY_NOTES } from "../ticket/ticket.data";
import type { ITicket, TPayNote } from "../ticket/ticket.interface";
import { TicketService } from "../ticket/ticket.service";
import {
	CLASSROOM_COMPARISON,
	COURSE_CONTENTS,
	getCommonQuestions,
} from "./plan.data";
import { PlanService } from "./plan.service";

const isPayNote = (note: string): note is TPayNote =>
	Object.hasOwn(PAY_NOTES, note);

const newsOf = (note: string) => {
	if (!isPayNote(note)) {
		return null;
	}
	const news = h("p", {
		className: `note ${note === "done" || note === "stopped" ? "good" : ""}`,
		textContent: PAY_NOTES[note],
	});
	news.setAttribute("role", "status");
	return news;
};

/** The price, and who can pay it. */
const fareCard = () =>
	h(
		"section",
		{ className: "ticket" },
		h(
			"header",
			{ lang: "de" },
			h("span", { textContent: "FAHRKARTE" }),
			h("span", { textContent: "Deutsch A1" }),
		),
		h(
			"div",
			{ className: "fares" },
			h(
				"div",
				{ className: "fare" },
				h(
					"div",
					{},
					h("b", { textContent: DAILY_PRICE }),
					h("p", { textContent: t`প্রতিদিন, ${TAX_NOTE}` }),
				),
				h("p", { className: "operators", textContent: "Robi · Cirkle" }),
			),
		),
	);

const contentsCard = () =>
	h(
		"section",
		{ className: "ticket" },
		h("header", {}, h("span", { textContent: "কোর্সে যা আছে" })),
		h(
			"ul",
			{},
			...COURSE_CONTENTS.map((text) =>
				h("li", {}, icon("check"), h("span", { textContent: text })),
			),
		),
	);

const PACES = [1, 2, 3, 5];
const USUAL_PACE = 2;

/** What the rest of the course costs at the learner's own pace. */
const costCalculator = () => {
	const lessonsLeft = JourneyService.countLessonsLeft();
	const result = statusBox("list");
	const choose = (pace: number) => {
		for (const [index, choice] of choices.entries()) {
			const isPicked = PACES[index] === pace;
			choice.className = isPicked ? "picked" : "soft";
			choice.ariaPressed = String(isPicked);
		}
		const { days, price } = PlanService.estimateCost(lessonsLeft, pace);
		result.replaceChildren(
			h("p", { textContent: t`কোর্স শেষ হবে প্রায় ${formatNumber(days)} দিনে।` }),
			h(
				"ul",
				{ className: "costs" },
				h(
					"li",
					{},
					h(
						"span",
						{},
						h("b", { textContent: "Robi · Cirkle" }),
						h("small", {
							textContent: t`${formatNumber(days)} দিন, দিনে ${DAILY_PRICE}`,
						}),
					),
					h("strong", { textContent: toTaka(price) }),
				),
			),
		);
	};
	const choices = PACES.map((pace) =>
		h("button", {
			type: "button",
			textContent: formatNumber(pace),
			onclick: () => choose(pace),
		}),
	);
	choose(USUAL_PACE);
	return h(
		"section",
		{ className: "card list" },
		h("h2", { textContent: "আপনার কত খরচ হবে?" }),
		h("p", { textContent: "দিনে কয়টি পাঠ করবেন?" }),
		h("div", { className: "row" }, ...choices),
		result,
		h("p", {
			className: "small",
			textContent: t`বাকি ${formatNumber(lessonsLeft)}টি পাঠ আর শেষে মক পরীক্ষার ${formatNumber(MOCK_EXAM_DAYS)} দিন ধরে একটি আনুমানিক হিসাব।`,
		}),
	);
};

const giftCard = ({ until }: ITicket) =>
	h(
		"section",
		{ className: "card list" },
		h("h2", { textContent: "আপনার টিকিট" }),
		h(
			"p",
			{},
			h("b", { textContent: t`${formatDate(until)} পর্যন্ত` }),
			t`, আর ${formatNumber(TicketService.daysLeft())} দিন।`,
		),
	);

/** Where a subscription is started, seen or stopped, or a gift ticket is seen. */
const ticketDesk = () => {
	const ticket = TicketService.getTicket();
	if (!TicketService.isSelling()) {
		return [
			h("p", {
				className: "note",
				textContent:
					"পেমেন্ট এখনো চালু হয়নি। চালু না হওয়া পর্যন্ত পুরো কোর্স বিনা মূল্যে খোলা।",
			}),
		];
	}
	if (ticket?.sub) {
		return SubscriptionPage.subscriptionDesk();
	}
	return [
		ticket && TicketService.isPaid()
			? giftCard(ticket)
			: SubscriptionPage.signUpCard().card,
	];
};

const installButton = () => {
	if (!canInstall()) {
		return null;
	}
	const install = button(
		"ফোনের হোম স্ক্রিনে রাখুন",
		async () => {
			await askToInstall();
			install.remove();
		},
		{ className: "soft" },
	);
	return install;
};

/** The plan: what it costs, what's in it, and what isn't. */
const showPlan = (note: string) => {
	const isPaid = TicketService.isPaid();
	const isSelling = TicketService.isSelling();
	const hasJustFinishedFirstLesson =
		note === "more" &&
		!TicketService.getTicket() &&
		LessonService.isFirstLessonDone(state.cards);
	show(
		h("h1", {
			textContent: hasJustFinishedFirstLesson
				? "প্রথম পাঠ শেষ। পরের স্টেশনে চলুন!"
				: "এক টিকিটে Frankfurt থেকে Berlin",
		}),
		newsOf(note),
		h(
			"div",
			{ className: "side" },
			fareCard(),
			...ticketDesk(),
			isSelling ? null : costCalculator(),
		),
		h(
			"div",
			{ className: "side" },
			contentsCard(),
			button(isPaid ? "পড়া চালিয়ে যান" : "যাত্রাপথে ফিরুন", goHome, {
				className: isPaid ? "main" : "soft",
			}),
			installButton(),
			h(
				"section",
				{ className: "card list" },
				h("h2", { textContent: "ক্লাসরুম কোর্সের সঙ্গে তুলনা" }),
				...CLASSROOM_COMPARISON.map((text) => h("p", { textContent: text })),
			),
		),
		h(
			"div",
			{ className: "side" },
			isSelling ? costCalculator() : null, // the sign-up fills the first column
			h(
				"section",
				{ className: "list" },
				h("h2", { textContent: "প্রশ্নোত্তর" }),
				...getCommonQuestions().map(([question, answer]) =>
					foldedAnswer(question, answer),
				),
			),
			button("কোর্সের পরিচিতি দেখুন", () => go(""), { className: "plain" }),
			h("p", { className: "small" }, config.footer),
		),
	);
	setLayout("columns");
};

export const PlanPage = { showPlan };
