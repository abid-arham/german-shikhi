const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";

/** A number in Bangla digits. */
export const toBangla = (value: number) => value.toLocaleString("bn-BD");

export const toTaka = (amount: number) => `৳${toBangla(amount)}`;

export const toBanglaDate = (time: number) =>
	new Date(time).toLocaleDateString("bn-BD", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});

/** Typed Bangla digits as 0 to 9. */
export const toLatinDigits = (text: string) =>
	text.replace(/[০-৯]/g, (digit) => String(BANGLA_DIGITS.indexOf(digit)));

/** Milliseconds as minutes and seconds, such as ৪:০৭. */
export const toClock = (milliseconds: number) => {
	const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
	return `${toBangla(Math.floor(seconds / 60))}:${toBangla(seconds % 60).padStart(2, "০")}`;
};
