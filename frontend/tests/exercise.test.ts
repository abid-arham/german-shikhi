import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { ExerciseService } from "../src/app/module/exercise/exercise.service";
import { LEVELS, WORDS } from "../src/app/module/level/level.data";

test("a quiz asks 15 different words with three different choices each", () => {
	const words = WORDS.filter((w) => w.level === 0);
	assert.ok(words.length > ExerciseService.ROUND_SIZE);
	const q = ExerciseService.createWordQuestions(words, ["read", "listen"]);
	assert.equal(q.length, ExerciseService.ROUND_SIZE);
	assert.equal(new Set(q.map((x) => x.word)).size, ExerciseService.ROUND_SIZE);
	assert.equal(
		ExerciseService.createWordQuestions(words.slice(0, 5), ["read"]).length,
		5,
		"a small level asks every word",
	);
	assert.deepEqual(
		q.slice(0, 2).map((x) => x.kind),
		["read", "listen"],
	);
	for (const x of q) {
		assert.equal(new Set(x.choices).size, 3);
		assert.ok(x.choices.includes(x.word));
	}
});

test("typed answers forgive case, punctuation and umlaut spelling, but not the article", () => {
	assert.equal(ExerciseService.checkTyped("die mutter", "die Mutter"), "right");
	assert.equal(ExerciseService.checkTyped("  Der   Fuss ", "der Fuß"), "right");
	assert.equal(ExerciseService.checkTyped("fuenf", "fünf"), "right");
	assert.equal(ExerciseService.checkTyped("das Cafe", "das Café"), "right");
	assert.equal(ExerciseService.checkTyped("das Café", "das Café"), "right");
	assert.equal(ExerciseService.checkTyped("fünf", "fünf"), "right");
	assert.equal(ExerciseService.checkTyped("die U Bahn", "die U-Bahn"), "right");
	assert.equal(ExerciseService.checkTyped("U-Bahn", "die U-Bahn"), "article");
	assert.equal(ExerciseService.checkTyped("wie gehts", "Wie geht's?"), "right");
	assert.equal(ExerciseService.checkTyped("Mutter", "die Mutter"), "article");
	assert.equal(
		ExerciseService.checkTyped("der Mutter", "die Mutter"),
		"article",
	);
	assert.equal(ExerciseService.checkTyped("die Vater", "die Mutter"), "wrong");
	assert.equal(ExerciseService.checkTyped("", "ja"), "wrong");
});

test("every level has sentences to build, each a complete sentence with a meaning", () => {
	for (const level of LEVELS) {
		assert.ok(level.sentences.length >= 6, level.title);
		for (const [de, bn] of level.sentences) {
			assert.match(de, /^[A-ZÄÖÜ].*[.?!]$/, de);
			assert.ok(bn && ExerciseService.sentenceWords(de).length >= 3, de);
		}
	}
});

test("sentence tiles come shuffled and only the right order counts", () => {
	const s = "Der Kurs fängt um neun Uhr an.";
	for (let k = 0; k < 20; k++) {
		const t = ExerciseService.createTiles(s);
		assert.deepEqual([...t].sort(), ExerciseService.sentenceWords(s).sort());
		assert.notDeepEqual(t, ExerciseService.sentenceWords(s));
	}
	assert.deepEqual(ExerciseService.sentenceWords("Die Rechnung, bitte."), [
		"Die",
		"Rechnung,",
		"bitte",
	]);
	assert.ok(
		ExerciseService.isBuiltRight(
			["Der", "Kurs", "fängt", "um", "neun", "Uhr", "an"],
			s,
		),
	);
	assert.ok(
		!ExerciseService.isBuiltRight(
			["Der", "Kurs", "um", "neun", "Uhr", "fängt", "an"],
			s,
		),
	);
});
