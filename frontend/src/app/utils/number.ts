import { toLatinDigits } from "./format";

const ONES =
	"null eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split(
		" ",
	);
const TENS = [
	"",
	"",
	"zwanzig",
	"dreißig",
	"vierzig",
	"fünfzig",
	"sechzig",
	"siebzig",
	"achtzig",
	"neunzig",
];

/** 0 to 99 in German words. The ones come first: 47 is siebenundvierzig. */
export const numberInGerman = (value: number) => {
	if (value < 20) {
		return ONES[value];
	}
	const ones = value % 10;
	const tens = TENS[Math.floor(value / 10)];
	if (!ones) {
		return tens;
	}
	return `${ones === 1 ? "ein" : ONES[ones]}und${tens}`;
};

/** The number typed, in Bangla or Western digits, or NaN. */
export const typedNumber = (text: string) =>
	Number.parseInt(toLatinDigits(text).replace(/\s/g, ""), 10);
