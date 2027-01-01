import { t } from "../../language/language";
import { go, renderRoute } from "../../lib/router";
import { h } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import type { TPayNote } from "./ticket.interface";
import { TicketService } from "./ticket.service";

const REMIND_DAYS = 3;

/** On the daily plan: the ticket ends soon, or has ended. A subscription renews itself, so it isn't mentioned while it runs. */
const ticketNote = () => {
	const ticket = TicketService.getTicket();
	if (!ticket || !TicketService.isSelling()) {
		return null;
	}
	const isPaid = TicketService.isPaid();
	if (isPaid && (ticket.sub || TicketService.daysLeft() > REMIND_DAYS)) {
		return null;
	}
	return h("a", {
		className: "note",
		href: "#plan",
		textContent: isPaid
			? t`টিকিটের আর ${formatNumber(TicketService.daysLeft())} দিন বাকি।`
			: "আপনার টিকিটের মেয়াদ শেষ। শেখা শব্দ ঝালাই করতে পারবেন, নতুন পাঠের জন্য সাবস্ক্রাইব করুন।",
	});
};

/** Keeps the ticket of a subscription that was just started or signed in to, and says so. */
const openTicket = async (text: string) => {
	await TicketService.keepTicket(text);
	go(TicketService.isPaid() ? "#pay-done" : "#plan");
};

/** A gift link, with a ticket in it. The ticket shouldn't stay in the address. */
const renderTicketLink = (text: string) => {
	const open = async () => {
		const ticket = await TicketService.keepTicket(text);
		let note: TPayNote = "broken";
		if (ticket) {
			note = ticket.until > Date.now() ? "done" : "ended";
		}
		history.replaceState(null, "", `#pay-${note}`);
		renderRoute();
	};
	open();
};

export const TicketPage = { ticketNote, openTicket, renderTicketLink };
