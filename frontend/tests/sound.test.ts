import "./setup";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import test from "node:test";
import { WORDS } from "../src/app/module/level/level.data";
import { RECORDINGS } from "../src/app/module/sound/recording.data";
import { LETTERS, SOUNDS } from "../src/app/module/sound/sound.data";
import { audioName } from "../src/app/utils/audioName";

test("every spoken text has its own recording, and the speakers match the lines", () => {
	const names = new Set([...RECORDINGS.keys()].map(audioName));
	assert.equal(names.size, RECORDINGS.size, "two texts share a file name");
	for (const [text, voices] of RECORDINGS) {
		assert.match(voices, /^[MF]+$/, text);
		if (text.includes(" — "))
			assert.equal(voices.length, text.split(" — ").length, text);
		assert.ok(
			existsSync(`public/audio/${audioName(text)}`),
			`no recording: run frontend/tools/make-audio.py for "${text}"`,
		);
	}
	assert.deepEqual(
		readdirSync("public/audio").filter((f) => !names.has(f)),
		[],
		"recordings nothing uses",
	);
});

test("every sound example is a word of the course, and letters that sound alike cover the alphabet", () => {
	const words = new Set(WORDS.map((w) => w.de));
	for (const [, , examples] of SOUNDS)
		for (const de of examples) assert.ok(words.has(de), de);
	assert.equal(new Set(LETTERS.map(([l]) => l)).size, 30);
});
