import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { CHATS } from "../src/app/module/chat/chat.data";
import { LEVELS } from "../src/app/module/level/level.data";
import { RECORDINGS } from "../src/app/module/sound/recording.data";
import { STORIES } from "../src/app/module/story/story.data";

const turns = CHATS.flatMap((chat) => chat.turns);

test("every town has a chat, which leads to its episode", () => {
	assert.equal(CHATS.length, LEVELS.length);
	CHATS.forEach(({ end }, level) => {
		assert.ok(end.includes(`"${STORIES[level].title}"`), end);
	});
});

test(" every turn has one right reply and two wrong ones with a reason", () => {
	assert.equal(new Set(turns.map(({ rina }) => rina[0])).size, turns.length);
	for (const { rina, reply, wrong } of turns) {
		assert.ok(rina[1] && reply[1], rina[0]);
		assert.equal(
			new Set([reply[0], ...wrong.map(([german]) => german)]).size,
			3,
			rina[0],
		);
		for (const [german, why] of wrong) assert.match(why, /[ঀ-৿]/, german);
	}
});

test("Rina speaks with the woman's voice and the learner with the man's", () => {
	for (const { rina, reply } of turns) {
		assert.equal(RECORDINGS.get(rina[0]), "F", rina[0]);
		assert.equal(RECORDINGS.get(reply[0]), "M", reply[0]);
	}
});
