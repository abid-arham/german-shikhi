export interface ICreatePaymentPayload {
	/** The ticket the customer already has: its days left are kept. */
	ticket?: string;
}

export interface IRestoreTicketPayload {
	trxId: string;
	/** Last four digits of the number that paid. */
	wallet: string;
}

/** What bKash adds to our address when it sends the customer back. */
export interface IPaymentCallbackQuery {
	paymentID?: string;
	status?: string;
}
