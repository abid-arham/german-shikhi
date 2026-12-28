export interface ICreatePaymentPayload {
	/** The ticket the learner already has: its days left are kept. */
	ticket?: string;
}

export interface ICreatedPayment {
	/** bKash's own page, where the learner pays. */
	paymentUrl: string;
}

export interface IRestoreTicketPayload {
	trxId: string;
	/** Last four digits of the number that paid. */
	wallet: string;
}
