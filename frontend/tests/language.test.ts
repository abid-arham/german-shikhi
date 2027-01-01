import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { ENGLISH } from "../src/app/language/english";
import { EXAM } from "../src/app/module/exam/exam.data";
import { GRAMMAR } from "../src/app/module/grammar/grammar.data";
import { WORDS } from "../src/app/module/level/level.data";
import { STORIES } from "../src/app/module/story/story.data";
import { BANGLA, findAllTexts } from "./texts";

const inEnglish = (text: string) => ENGLISH[text] ?? text;

const countValues = (text: string) => text.match(/\{\d*\}/g)?.length ?? 0;

test("every Bangla text has an English one", () => {
	const missing = [...findAllTexts()]
		.filter(([text]) => !ENGLISH[text])
		.map(([text, file]) => `${file}: ${text}`);
	assert.deepEqual(missing, []);
});

test("no English text is left over from a Bangla one that changed", () => {
	const texts = findAllTexts();
	assert.deepEqual(
		Object.keys(ENGLISH).filter((text) => !texts.has(text)),
		[],
	);
});

test("an English text keeps every value, and no Bangla", () => {
	for (const [bangla, english] of Object.entries(ENGLISH)) {
		assert.equal(countValues(english), countValues(bangla), bangla);
		assert.ok(!BANGLA.test(english), english);
	}
});

test("the choices of a question stay different in English", () => {
	const questions = [
		...STORIES.flatMap(({ questions }) => questions),
		...GRAMMAR.flatMap(({ quiz }) => quiz),
		...EXAM.flat().flatMap(({ questions }) => questions),
	];
	for (const [prompt, choices] of questions) {
		if (Array.isArray(choices)) {
			const texts = new Set(choices.map(inEnglish));
			assert.equal(texts.size, choices.length, `${prompt} ${[...texts]}`);
		}
	}
});

test("two words with different Bangla don't get the same English", () => {
	const seen = new Map<string, string>();
	const mixed: string[] = [];
	for (const { de, bn } of WORDS) {
		const english = inEnglish(bn);
		const earlier = seen.get(english);
		if (earlier && earlier !== bn) {
			mixed.push(`${de}: ${bn} and ${earlier} are both "${english}"`);
		}
		seen.set(english, bn);
	}
	assert.deepEqual(mixed, []);
});
