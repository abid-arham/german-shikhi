import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { REVIEW_GAPS } from "../src/app/module/lesson/lesson.constant";
import type { ICard } from "../src/app/module/lesson/lesson.interface";
import { ReviewService } from "../src/app/module/lesson/review.service";

const night = new Date(2026, 11, 23, 22, 30).getTime();
const tomorrow = new Date(2026, 11, 24).getTime();

test("a remembered new word comes back at the start of the next day", () => {
	const card = ReviewService.review(undefined, true, night);
	assert.deepEqual(card, { box: 0, due: tomorrow });
	assert.equal(ReviewService.isDue(card, tomorrow - 1), false);
	assert.equal(ReviewService.isDue(card, tomorrow), true);
});

test("each remembered review waits longer, up to the last gap", () => {
	let card: ICard | undefined;
	const days: number[] = [];
	for (let i = 0; i < REVIEW_GAPS.length + 2; i++) {
		card = ReviewService.review(card, true, night);
		days.push(Math.round((card.due - tomorrow) / 86400000) + 1);
	}
	assert.deepEqual(days, [1, 3, 7, 14, 30, 30, 30]);
});

test("a missed word is due now and starts again from the first gap", () => {
	const missed = ReviewService.review({ box: 3, due: 0 }, false, night);
	assert.deepEqual(missed, { box: -1, due: night });
	assert.equal(ReviewService.isDue(missed, night), true);
	assert.equal(ReviewService.review(missed, true, night).due, tomorrow);
});
