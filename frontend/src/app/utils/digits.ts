const BANGLA_DIGITS = "০১২৩৪৫৬৭৮৯";

/** Bangla digits as 0 to 9. */
export const toLatinDigits = (text: string) =>
	text.replace(/[০-৯]/g, (digit) => String(BANGLA_DIGITS.indexOf(digit)));
