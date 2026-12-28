export interface IRequestOtpPayload {
	phone: string;
}

export interface IRequestedOtp {
	/** Names the SMS code that was sent. */
	referenceNo: string;
}

export interface IVerifyOtpPayload {
	referenceNo: string;
	otp: string;
}

export type TSubscriptionStatus = "active" | "pending" | "ended";

export interface ISubscriptionAnswer {
	status: TSubscriptionStatus;
	/** A new ticket, while the subscription is active. */
	ticket?: string;
}
