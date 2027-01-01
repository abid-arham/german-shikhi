import { toLatinDigits } from "../utils/digits";
import type { TLanguage, TTexts } from "./language.interface";

type TValue = string | number | undefined;

const KEY = "german-shikhi:language";

const load = async (): Promise<TTexts | null> => {
	if (localStorage.getItem(KEY) !== "en") {
		return null;
	}
	try {
		return (await import("./english")).ENGLISH;
	} catch {
		return null; // without internet, and never opened in English before
	}
};

// Everything that shows text waits for this, so texts made while a module loads come out right too.
const english = await load();

export const language: TLanguage = english ? "en" : "bn";

/** Texts that came out in English, so that they aren't taken for German. */
const translated = new Set<string>();

const fill = (text: string, values: string[]) => {
	let next = 0;
	return text.replace(
		/\{(\d*)\}/g,
		(_place, index: string) => values[index ? Number(index) : next++] ?? "",
	);
};

/** "1 words" as "1 word". */
const useSingular = (text: string) =>
	text.replace(
		/(?<![\d.,/])1 (?:(more|earlier) )?(word|day|minute|lesson|question|answer|level|town|star)s\b/g,
		(_match, between: string | undefined, noun: string) =>
			between ? `1 ${between} ${noun}` : `1 ${noun}`,
	);

const translate = (texts: TTexts, text: string, values: string[]) => {
	const isEnglish =
		text in texts ||
		values.some((value) => value in texts || translated.has(value));
	const filled = fill(
		texts[text] ?? text,
		values.map((value) => texts[value] ?? value),
	);
	const result = toLatinDigits(values.length ? useSingular(filled) : filled);
	if (isEnglish) {
		translated.add(result);
	}
	return result;
};

/**
 * A text in the chosen language: t("শব্দ"), or t`${n}টি শব্দ` with values in it.
 * Plain texts given to h() are translated there, so only texts with values need this.
 */
export const t = (
	text: string | TemplateStringsArray,
	...values: TValue[]
): string => {
	const texts = values.map(String);
	if (typeof text === "string") {
		return english ? translate(english, text, texts) : text;
	}
	const pattern = text.join("{}");
	return english ? translate(english, pattern, texts) : fill(pattern, texts);
};

/** Words are listed in small letters. As a heading, one starts with a capital. */
export const toTitle = (text: string) => {
	const title = t(text);
	if (title === text) {
		return text;
	}
	const result = title[0].toUpperCase() + title.slice(1);
	translated.add(result);
	return result;
};

export const isTranslated = (text: string) => translated.has(text);

/** Opens the page again, because texts are already in place everywhere. */
export const setLanguage = (next: TLanguage) => {
	localStorage.setItem(KEY, next);
	location.reload();
};
