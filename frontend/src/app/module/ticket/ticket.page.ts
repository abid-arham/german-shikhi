import { go, renderRoute } from "../../lib/router";
import { h } from "../../utils/dom";
import { toBangla } from "../../utils/format";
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
			? `টিকিটের আর ${toBangla(TicketService.daysLeft())} দিন বাকি। এখন নবায়ন করলেও বাকি দিনগুলো থাকবে।`
			: "আপনার টিকিটের মেয়াদ শেষ। শেখা শব্দ ঝালাই করতে পারবেন, নতুন পাঠের জন্য টিকিট নিন।",
	});
};

/** Keeps a ticket that was just bought or brought back, and says so. */
const openTicket = async (text: string) => {
	await TicketService.keepTicket(text);
	go(TicketService.isPaid() ? "#pay-done" : "#plan");
};

/** A link with a ticket in it: back from paying, or a gift. The ticket shouldn't stay in the address. */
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
