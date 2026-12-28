import config from "../../config";
import { askToInstall, canInstall } from "../../lib/install";
import { go, goHome } from "../../lib/router";
import { show } from "../../lib/screen";
import { state } from "../../lib/store";
import { button, foldedAnswer, h, icon, statusBox } from "../../utils/dom";
import { toBangla, toBanglaDate, toTaka } from "../../utils/format";
import { LessonService } from "../lesson/lesson.service";
import { PaymentPage } from "../payment/payment.page";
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

/** Both ways to pay and their prices. */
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
					h("p", { textContent: `প্রতিদিন, ${TAX_NOTE}` }),
				),
				h("p", { className: "operators", textContent: "Robi · Cirkle" }),
			),
			h(
				"div",
				{ className: "fare" },
				h(
					"div",
					{},
					h("b", { textContent: toTaka(config.ticket_price) }),
					h("p", { textContent: `${toBangla(config.ticket_days)} দিন, একবারে` }),
				),
				h("p", { className: "operators", textContent: "bKash" }),
			),
		),
	);

const contentsCard = () =>
	h(
		"section",
		{ className: "ticket" },
		h("div", { className: "tear" }),
		h(
			"ul",
			{},
			...COURSE_CONTENTS.map((text) =>
				h("li", {}, icon("check"), h("span", { textContent: text })),
			),
		),
	);

const paidDesk = (ticket: ITicket) => {
	const answer = statusBox();
	return [
		h(
			"section",
			{ className: "card list" },
			h("h2", { textContent: "আপনার টিকিট" }),
			h(
				"p",
				{},
				h("b", { textContent: `${toBanglaDate(ticket.until)} পর্যন্ত` }),
				`, আর ${toBangla(TicketService.daysLeft())} দিন।`,
			),
			ticket.trx
				? h("p", {
						className: "small",
						textContent: `TrxID: ${ticket.trx}। অন্য ফোনে টিকিট আনতে এটি লাগবে।`,
					})
				: null,
		),
		...(TicketService.canPayWith("bkash")
			? PaymentPage.payForm(answer, true)
			: []),
		answer,
	];
};

const offerDesk = () => {
	const answer = statusBox();
	return [
		TicketService.canPayWith("bdapps") ? SubscriptionPage.signUpCard() : null,
		...(TicketService.canPayWith("bkash")
			? [
					...PaymentPage.payForm(answer),
					answer,
					PaymentPage.restoreForm(answer),
				]
			: []),
	];
};

/** Where a ticket is bought, seen, stopped or brought back. */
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
	return ticket && TicketService.isPaid() ? paidDesk(ticket) : offerDesk();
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
const showPlan = (note = "", paymentId = "") => {
	const isPaid = TicketService.isPaid();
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
		note === "wait" && paymentId ? PaymentPage.checkAgainLink(paymentId) : null,
		fareCard(),
		...ticketDesk(),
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
		h(
			"section",
			{ className: "list" },
			h("h2", { textContent: "প্রশ্ন" }),
			...getCommonQuestions().map(([question, answer]) =>
				foldedAnswer(question, answer),
			),
		),
		button("কোর্সের পরিচিতি দেখুন", () => go(""), { className: "plain" }),
		h("p", { className: "small" }, config.credits),
	);
};

const renderPlan = (note: string) => showPlan(note);

/** "#pay-wait-12": the note, then maybe the payment it's about. */
const renderPayment = (rest: string) => {
	const [note, ...payment] = rest.split("-");
	showPlan(note, payment.join("-"));
};

export const PlanPage = { renderPlan, renderPayment };
