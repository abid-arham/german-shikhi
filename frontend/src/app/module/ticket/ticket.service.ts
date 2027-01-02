import config from "../../config";
import { go, replaceWith } from "../../lib/router";
import { save, state } from "../../lib/store";
import { DAY } from "../../utils/date";
import { readTicket } from "../../utils/ticket";
import type { ITicket } from "./ticket.interface";

let ticket: ITicket | null = null;

const loadTicket = async () => {
	ticket = await readTicket(state.ticket, config.ticket_public_key);
};

const getTicket = () => ticket;

/** Whether a number can be signed up yet. */
const isSignUpOpen = () => config.is_sign_up_open;

/** The whole course needs this, from the first lesson on. */
const isPaid = () => ticket !== null && ticket.until > Date.now();

/** Has signed up or logged in, even if the ticket has run out since. */
const isMember = () => ticket !== null;

const daysLeft = () =>
	ticket ? Math.ceil((ticket.until - Date.now()) / DAY) : 0;

/** Sends a learner without a ticket to the plan page. True if it did. */
const needsTicket = () => {
	if (isPaid()) {
		return false;
	}
	go("#plan-more");
	return true;
};

/** The same for a page's address. Back then doesn't return to the locked page. */
const guardPage = () => {
	if (isPaid()) {
		return false;
	}
	replaceWith("#plan-more");
	return true;
};

/** Checks a new ticket and keeps it, unless the one we have lasts longer. */
const keepTicket = async (text: string) => {
	const found = await readTicket(text, config.ticket_public_key);
	if (found && found.until >= (ticket?.until ?? 0)) {
		ticket = found;
		state.ticket = text;
		save();
	}
	return found;
};

const dropTicket = () => {
	ticket = null;
	delete state.ticket;
	save();
};

export const TicketService = {
	loadTicket,
	getTicket,
	isSignUpOpen,
	isPaid,
	isMember,
	daysLeft,
	needsTicket,
	guardPage,
	keepTicket,
	dropTicket,
};
