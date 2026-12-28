import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import type { ICard } from "../src/app/module/lesson/lesson.interface";
import { LessonService } from "../src/app/module/lesson/lesson.service";
import { WORDS } from "../src/app/module/level/level.data";

const CARD: ICard = { box: 0, due: 0 };

test("the next lesson is the first five words not yet studied", () => {
	assert.deepEqual(
		LessonService.nextLesson(WORDS, {})?.words.map((w) => w.de),
		WORDS.slice(0, 5).map((w) => w.de),
	);
	const seen = Object.fromEntries(WORDS.slice(0, 7).map((w) => [w.de, CARD]));
	const lesson = LessonService.nextLesson(WORDS, seen);
	assert.equal(lesson?.number, 2);
	assert.deepEqual(
		lesson?.words.map((w) => w.de),
		WORDS.slice(7, 10).map((w) => w.de),
	);
	assert.equal(
		LessonService.nextLesson(
			WORDS,
			Object.fromEntries(WORDS.map((w) => [w.de, CARD])),
		),
		null,
	);
});
