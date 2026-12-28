import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { SKYLINES } from "../src/app/components/skyline.data";
import { GRAMMAR } from "../src/app/module/grammar/grammar.data";
import { LEVELS } from "../src/app/module/level/level.data";
import { RECORDINGS } from "../src/app/module/sound/recording.data";
import { RINA, STORIES } from "../src/app/module/story/story.data";

test("every level has a story, a grammar lesson and a skyline, and their questions can be answered", () => {
	assert.deepEqual(
		[STORIES.length, GRAMMAR.length],
		[LEVELS.length, LEVELS.length],
	);
	for (const l of [...LEVELS, { town: "Berlin" }])
		assert.equal(SKYLINES[l.town]?.length, 2, l.town);
	for (const [prompt, choices, answer] of [
		...STORIES.flatMap((x) => x.questions),
		...GRAMMAR.flatMap((x) => x.quiz),
	]) {
		assert.ok(new Set(choices).size === 3 && choices[answer], prompt);
	}
	for (const s of STORIES)
		for (const [who, de, bn] of s.lines) {
			assert.ok(bn, de);
			assert.equal(
				RECORDINGS.get(de),
				who === RINA ? "F" : "M",
				`${who} speaks with the wrong voice: ${de}`,
			);
		}
	for (const g of GRAMMAR)
		for (const p of g.points)
			if (p.table)
				for (const r of p.table) assert.equal(r.length, p.table[0].length, p.h);
});
