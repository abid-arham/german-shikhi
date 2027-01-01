import { language } from "../language/language";

const LOCALE = language === "en" ? "en-GB" : "bn-BD";

/** A number in the digits of the chosen language. */
export const formatNumber = (value: number) => value.toLocaleString(LOCALE);

export const toTaka = (amount: number) => `৳${formatNumber(amount)}`;

export const formatDate = (time: number) =>
	new Date(time).toLocaleDateString(LOCALE, {
		day: "numeric",
		month: "long",
		year: "numeric",
	});

/** Milliseconds as minutes and seconds, such as ৪:০৭. */
export const toClock = (milliseconds: number) => {
	const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
	return `${formatNumber(Math.floor(seconds / 60))}:${formatNumber(seconds % 60).padStart(2, formatNumber(0))}`;
};
