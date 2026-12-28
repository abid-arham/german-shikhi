import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { InsightService } from "../src/app/module/insight/insight.service";
import { WORDS } from "../src/app/module/level/level.data";
import { PlanService } from "../src/app/module/plan/plan.service";

test("every studied word is counted once, by how well it's remembered", () => {
	const [first, second, third] = WORDS;
	const { strong, learning, missed } = InsightService.getMemory(WORDS, {
		[first.de]: { box: -1, due: 0 },
		[second.de]: { box: 2, due: 0 },
		[third.de]: { box: 3, due: 0 },
	});
	assert.deepEqual([missed, learning, strong], [[first], [second], [third]]);
});

test("the word of the day stays all day and changes at midnight", () => {
	const at = (day: number, hour: number) =>
		InsightService.getWordOfDay(WORDS, new Date(2027, 0, day, hour).getTime());
	assert.equal(at(5, 0), at(5, 23));
	assert.notEqual(at(5, 23), at(6, 0));
});

test("the cost estimate leaves time for mock exams and rounds tickets up", () => {
	assert.deepEqual(PlanService.estimateCost(130, 2), {
		days: 79,
		daily: 439,
		tickets: 3,
		once: 450,
	});
	assert.equal(PlanService.estimateCost(0, 1).tickets, 1);
});
