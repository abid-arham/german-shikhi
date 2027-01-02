/** Short codes that the frontend explains to the learner in Bangla. */
export type TErrorCode =
	| "bad-request"
	| "code"
	| "logged-out"
	| "no-ticket"
	| "not-found"
	| "not-yet"
	| "phone"
	| "refused"
	| "server"
	| "slow-down";

/** A refusal with the right HTTP status. Any other error counts as a fault of ours. */
export class AppError extends Error {
	constructor(
		readonly statusCode: number,
		readonly code: TErrorCode,
		message: string,
	) {
		super(message);
		this.name = "AppError";
	}
}
