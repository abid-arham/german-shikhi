import httpStatus from "http-status";
import { AppError } from "./AppError";
import { HOUR } from "./date";

interface ICount {
	attempts: number;
	resetAt: number;
}

// The counts live in memory, so a restart clears them. Move them to the database if there's ever more than one server.
const counts = new Map<string, ICount>();

/** Allows `most` attempts an hour for the same key. */
export const countAttempt = (key: string, most: number) => {
	const now = Date.now();
	for (const [other, { resetAt }] of counts) {
		if (resetAt <= now) {
			counts.delete(other);
		}
	}
	const count = counts.get(key) ?? { attempts: 0, resetAt: now + HOUR };
	count.attempts += 1;
	counts.set(key, count);
	if (count.attempts > most) {
		throw new AppError(
			httpStatus.TOO_MANY_REQUESTS,
			"slow-down",
			"Too many attempts. Try again in an hour",
		);
	}
};
