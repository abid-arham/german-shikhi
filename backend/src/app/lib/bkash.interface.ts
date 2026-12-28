export interface IBkashTokenAnswer {
	id_token?: string;
	/** Seconds. */
	expires_in?: number | string;
	statusCode?: string;
	statusMessage?: string;
}

/** What bKash says when it refuses a call. */
interface IBkashRefusal {
	externalCode?: string;
	errorMessageEn?: string;
}

export interface IBkashCreateAnswer extends IBkashRefusal {
	paymentId?: string;
	bkashURL?: string;
}

export interface IBkashPaymentAnswer extends IBkashRefusal {
	paymentId?: string;
	/** "Completed" once the money was taken. */
	transactionStatus?: string;
	trxId?: string;
	amount?: string;
	currency?: string;
	payerAccount?: string;
}

export interface IBkashCreatePayload {
	amount: number;
	merchantInvoiceNumber: string;
	callbackURL: string;
}
