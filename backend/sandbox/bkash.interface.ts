/** What the tester chose on the pay page. */
export type TCheckoutChoice = "pay" | "cancel" | "fail" | "lost";

export interface ISandboxPayment {
	id: string;
	amount: string;
	currency: string;
	callbackURL: string;
	transactionStatus: "Initiated" | "Completed";
	trxId?: string;
	payerAccount?: string;
	isApproved: boolean;
	/** How many of the next answers get lost on the way. */
	answersToLose: number;
}

/** The tests change these to see what our side does. */
export interface IBkashSandboxState {
	acceptsSignIn: boolean;
	/** Reports this amount instead of the real one. */
	reportedAmount?: string;
	/** Every call that came in, by path. */
	calls: string[];
}
