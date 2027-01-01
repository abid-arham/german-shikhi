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

export interface ISignUp {
	card: HTMLElement;
	/** Brings the card into view, for a new member or for one who signs in. */
	open: (isMember: boolean) => void;
}
