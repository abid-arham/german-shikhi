/** What's inside a ticket. The backend signs it, and the app checks the signature itself, so a paid course also opens without internet. */
export interface ITicket {
	/** When it ends. */
	until: number;
	/** Subscriber id, for a Robi or Cirkle subscription. */
	sub?: string;
	/** Set on a gift. */
	gift?: boolean;
}

/** The backend's answer with a new ticket in it. */
export interface ITicketAnswer {
	ticket: string;
}

/** How the learner got to the plan page, as in #pay-done. */
export type TPayNote =
	| "more"
	| "done"
	| "stopped"
	| "ended"
	| "elsewhere"
	| "out"
	| "broken";
