import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { keyOf } from "../src/app/lib/shortcuts";
import { LEVELS } from "../src/app/module/level/level.data";
import { LevelService } from "../src/app/module/level/level.service";
import { PlatformService } from "../src/app/module/platform/platform.service";

test("every level's city view has its own town and the next on phones, and more on bigger screens", () => {
	LEVELS.forEach(({ town }, level) => {
		const towns = PlatformService.getTownsInView(level);
		const namesOf = (...reaches: string[]) =>
			towns.filter(({ reach }) => reaches.includes(reach)).map((t) => t.town);
		assert.deepEqual(namesOf("near"), [town, LevelService.townAfter(level)]);
		assert.equal(namesOf("near", "mid").length, 4);
		assert.equal(new Set(towns.map((t) => t.town)).size, 7);
	});
});

test("shortcuts go by the key's place, whatever the keyboard writes", () => {
	assert.equal(keyOf({ code: "Digit2" }), "2");
	assert.equal(keyOf({ code: "Numpad2" }), "2");
	assert.equal(keyOf({ code: "KeyL" }), "L");
	assert.equal(keyOf({ code: "Space" }), undefined);
	assert.equal(keyOf({ code: "NumpadEnter" }), undefined);
});
