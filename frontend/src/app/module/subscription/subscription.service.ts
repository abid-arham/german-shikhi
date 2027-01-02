import config from "../../config";
import { ApiError, postToApi } from "../../lib/api";
import { go, renderRoute } from "../../lib/router";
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

/** Sends the ticket. If other devices have taken this one's place, it's logged out here. */
const sendTicket = async <T>(path: string) => {
	try {
		return await postToApi<T>(path, { ticket: state.ticket });
	} catch (error) {
		if (error instanceof ApiError && error.code === "logged-out") {
			TicketService.dropTicket();
			if (!isSessionOpen()) {
				go("#pay-elsewhere");
			}
		}
		throw error;
	}
};

const cancel = async () => {
	await sendTicket("/subscription/cancel");
	TicketService.dropTicket();
};

/** Only on this device. It also works without internet, but then the server still counts the device. */
const logOut = () => {
	const payload = { ticket: state.ticket };
	TicketService.dropTicket();
	postToApi("/subscription/logout", payload).catch(() => {});
};

/** Asks whether the subscription still runs, and keeps the new ticket. */
const refresh = async () => {
	const { status, ticket } = await sendTicket<ISubscriptionAnswer>(
		"/subscription/refresh",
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
		return; // no internet: next visit. Logged out: it has said so.
	}
	if (wasPaid !== TicketService.isPaid() && !isSessionOpen()) {
		renderRoute();
	}
};

export const SubscriptionService = {
	requestOtp,
	verifyOtp,
	cancel,
	logOut,
	refresh,
	refreshDaily,
};
