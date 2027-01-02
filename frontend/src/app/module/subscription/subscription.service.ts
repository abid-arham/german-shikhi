import config from "../../config";
import { postToApi } from "../../lib/api";
import { renderRoute } from "../../lib/router";
import { isSessionOpen } from "../../lib/session";
import { state } from "../../lib/store";
import { DAY } from "../../utils/date";
import type { ITicketAnswer } from "../ticket/ticket.interface";
import { TicketService } from "../ticket/ticket.service";
import type {
	IRequestedOtp,
	IRequestOtpPayload,
	ISubscriptionAnswer,
	IVerifyOtpPayload,
} from "./subscription.interface";

/** A subscription's ticket lasts seven days without internet. */
const TICKET_DAYS = 7;

const requestOtp = (payload: IRequestOtpPayload) =>
	postToApi<IRequestedOtp>("/subscription/request-otp", payload);

const verifyOtp = (payload: IVerifyOtpPayload) =>
	postToApi<ITicketAnswer>("/subscription/verify-otp", payload);

const cancel = async () => {
	await postToApi("/subscription/cancel", { ticket: state.ticket });
	TicketService.dropTicket();
};

/** Asks whether the subscription still runs, and keeps the new ticket. */
const refresh = async () => {
	const { status, ticket } = await postToApi<ISubscriptionAnswer>(
		"/subscription/refresh",
		{ ticket: state.ticket },
	);
	if (status === "ended") {
		TicketService.dropTicket();
	} else if (ticket) {
		await TicketService.keepTicket(ticket);
	}
};

/** A subscription can also be stopped by SMS, so it's checked once a day. */
const refreshDaily = async () => {
	const ticket = TicketService.getTicket();
	if (!ticket?.sub || !config.api_url) {
		return;
	}
	if (ticket.until - Date.now() > (TICKET_DAYS - 1) * DAY) {
		return;
	}
	const wasPaid = TicketService.isPaid();
	try {
		await refresh();
	} catch {
		return; // no internet: next visit
	}
	if (wasPaid !== TicketService.isPaid() && !isSessionOpen()) {
		renderRoute();
	}
};

export const SubscriptionService = {
	requestOtp,
	verifyOtp,
	cancel,
	refresh,
	refreshDaily,
};
