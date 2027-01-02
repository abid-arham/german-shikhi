import type { Subscriber } from "../../../generated/prisma/client";

export interface IRequestOtpPayload {
	/** Eleven digits, such as 01812345678. */
	phone: string;
}

export interface IVerifyOtpPayload {
	/** Names the SMS code that was sent. */
	referenceNo: string;
	otp: string;
}

export interface ISubscriptionPayload {
	/** The subscriber's current ticket. It may have ended. */
	ticket: string;
}

/** Whose ticket it is, and the device it was made for. */
export interface ILogin {
	subscriber: Subscriber;
	device?: string;
}

/** "pending" means that it's subscribed, but the day isn't paid yet. */
export type TSubscriptionStatus = "active" | "pending" | "ended";

export interface ISubscriptionResult {
	status: TSubscriptionStatus;
	/** A new ticket, while the subscription is active. */
	ticket?: string;
}
