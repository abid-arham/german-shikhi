import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { townAt } from "../src/app/components/routeBand";
import { JourneyService } from "../src/app/module/journey/journey.service";
import { dayOf } from "../src/app/utils/date";
import { streakAfter } from "../src/app/utils/streak";

test("the streak grows on consecutive days and restarts after a gap", () => {
	const day = (d: number, h = 20) => new Date(2026, 11, d, h).getTime();
	let s = streakAfter({ streak: 0 }, day(23));
	assert.deepEqual(s, { streak: 1, lastDay: "2026-12-23" });
	assert.deepEqual(streakAfter(s, day(23, 23)), s); // twice in one day counts once
	s = streakAfter(s, day(24, 0));
	assert.equal(s.streak, 2);
	assert.equal(streakAfter(s, day(26)).streak, 1);
	assert.equal(dayOf(day(31, 23)), "2026-12-31");
	assert.equal(
		streakAfter(
			{ streak: 4, lastDay: "2026-12-31" },
			new Date(2027, 0, 1, 9).getTime(),
		).streak,
		5,
	);
});

test("the exam pace leaves two weeks for mock exams", () => {
	const now = new Date(2026, 11, 23, 20).getTime();
	assert.deepEqual(JourneyService.getPace("2027-02-05", 60, now), {
		days: 44,
		lessonsPerDay: 2,
	});
	assert.deepEqual(
		JourneyService.getPace("2026-12-30", 10, now),
		{ days: 7, lessonsPerDay: 10 },
		"close to the exam, everything is left for today",
	);
	assert.deepEqual(JourneyService.getPace("2026-12-23", 10, now), {
		days: 0,
		lessonsPerDay: 0,
	});
	assert.equal(JourneyService.getPace("2026-12-20", 10, now).days, -3);
	assert.equal(JourneyService.getPace("2027-02-05", 0, now).lessonsPerDay, 0);
});

test("the train on the landing page is in the first town at the top and in the last at the end", () => {
	assert.equal(townAt(0, 13), 0);
	assert.equal(townAt(0.5, 13), 6);
	assert.equal(townAt(1, 13), 12);
});
