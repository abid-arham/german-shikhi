import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import type { ICard } from "../src/app/module/lesson/lesson.interface";
import { LEVELS, WORDS } from "../src/app/module/level/level.data";
import { LevelService } from "../src/app/module/level/level.service";

const CARD: ICard = { box: 0, due: 0 };

test("the course is whole lessons of five different words", () => {
	for (const level of LEVELS)
		for (const [, words] of level.lessons)
			assert.equal(words.length, 5, level.title);
	assert.equal(new Set(WORDS.map((w) => w.de)).size, WORDS.length);
	for (const w of WORDS)
		assert.ok(
			w.de && w.bn && w.pic && w.topic && w.level >= 0,
			JSON.stringify(w),
		);
	// Listening answers are told apart by their Bangla meaning, so it must be unique inside a level.
	LEVELS.forEach((_, i) => {
		const own = WORDS.filter((w) => w.level === i);
		assert.equal(
			new Set(own.map((w) => w.bn)).size,
			own.length,
			LEVELS[i].title,
		);
	});
});

test("every town differs", () => {
	assert.equal(new Set(LEVELS.map((l) => l.town)).size, LEVELS.length);
	for (const l of LEVELS) assert.ok(l.town && l.fact, l.title);
});

test("levels and their tasks open in order", () => {
	const cards: Record<string, ICard> = {};
	let s = LevelService.levelState(0, WORDS, cards, {});
	assert.ok(s.open && s.lesson && !s.listen && !s.test);
	assert.equal(LevelService.levelState(1, WORDS, cards, {}).open, false);

	for (const w of s.words) cards[w.de] = CARD;
	s = LevelService.levelState(0, WORDS, cards, {});
	assert.ok(
		!s.lesson && s.listen && !s.type && !s.test,
		"lessons done opens the listening game only",
	);
	s = LevelService.levelState(0, WORDS, cards, { "0:listen": true });
	assert.ok(s.type && !s.test, "listening opens typing");
	s = LevelService.levelState(0, WORDS, cards, {
		"0:listen": true,
		"0:type": true,
		"0:grammar": true,
	});
	assert.ok(s.build && !s.test, "grammar opens sentence building");
	s = LevelService.levelState(0, WORDS, cards, {
		"0:listen": true,
		"0:type": true,
		"0:grammar": true,
		"0:build": true,
	});
	assert.ok(s.exam && !s.test, "sentence building opens exam practice");
	assert.ok(
		LevelService.levelState(0, WORDS, cards, {
			"0:listen": true,
			"0:type": true,
			"0:grammar": true,
			"0:build": true,
			"0:exam": true,
		}).test,
		"exam practice opens the test",
	);

	const done = {
		"0:listen": true,
		"0:type": true,
		"0:grammar": true,
		"0:build": true,
		"0:exam": true,
		"0:test": true,
	};
	assert.ok(LevelService.levelState(0, WORDS, cards, done).passed);
	const next = LevelService.levelState(1, WORDS, cards, done);
	assert.ok(
		next.open && next.lesson && !next.listen,
		"passing the test opens the next level at its first lesson",
	);
});

test("grammar comes between typing and sentence building", () => {
	const cards = Object.fromEntries(
		WORDS.filter((w) => w.level === 0).map((w) => [w.de, CARD]),
	);
	const s = LevelService.levelState(0, WORDS, cards, {
		"0:listen": true,
		"0:type": true,
	});
	assert.ok(s.story && s.grammar && !s.build && !s.test);
});

test("the level test needs 80 percent", () => {
	assert.ok(LevelService.isPassed(12, 15));
	assert.ok(!LevelService.isPassed(11, 15));
	assert.ok(LevelService.isPassed(8, 10) && !LevelService.isPassed(7, 10));
});
