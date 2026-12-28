export const MINUTE = 60 * 1000;
export const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

/** The moment this many milliseconds from now. */
export const fromNow = (milliseconds: number) =>
	new Date(Date.now() + milliseconds);
