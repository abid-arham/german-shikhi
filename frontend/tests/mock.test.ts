import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { ExamService } from "../src/app/module/exam/exam.service";
import { PAPERS } from "../src/app/module/mock/mock.data";
import type { TAnswers, TMarks } from "../src/app/module/mock/mock.interface";
import { MockService } from "../src/app/module/mock/mock.service";

PAPERS.forEach((paper, k) => {
	test(`mock paper ${k + 1} has four parts of 15 points, and every question can be answered`, () => {
		assert.deepEqual(
			paper.map((p) => [p.name, p.minutes]),
			[
				["Hören", 20],
				["Lesen", 25],
				["Schreiben", 20],
				["Sprechen", 15],
			],
		);
		paper.forEach((part, p) => {
			const all = MockService.getQuestions(part, p);
			assert.equal(
				all.reduce(
					(sum, { question }) =>
						sum + (MockService.isSelfMarked(question) ? question.max : 1),
					0,
				),
				15,
				part.name,
			);
			assert.equal(new Set(all.map((x) => x.key)).size, all.length);
			for (const { task, question } of all) {
				if (task.plays) assert.ok(task.text, task.part);
				if (MockService.isSelfMarked(question))
					assert.ok(question.ask && question.model, JSON.stringify(question));
				else if (ExamService.isGap(question))
					assert.ok(ExamService.isRight(question, question[1]), question[0]);
				else
					assert.ok(
						new Set(question[1]).size === question[1].length &&
							question[1][question[2]],
						question[0],
					);
			}
		});
		assert.deepEqual(
			paper[0].tasks.map((t) => t.plays),
			[2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 2, 2, 2],
		);
	});
});

test("the mock exam is scored out of 100 and needs 60", () => {
	const [paper] = PAPERS;
	const given: TAnswers = {};
	const marks: TMarks = {};
	assert.deepEqual(
		MockService.getScore(paper, given, marks),
		{ parts: [0, 0, 0, 0], points: 0, passed: false },
		"a blank paper",
	);
	paper.forEach((part, p) => {
		for (const { question, key } of MockService.getQuestions(part, p)) {
			if (MockService.isSelfMarked(question)) marks[key] = 1;
			else given[key] = ExamService.isGap(question) ? question[1] : question[2];
		}
	});
	assert.deepEqual(MockService.getScore(paper, given, marks), {
		parts: [15, 15, 15, 15],
		points: 100,
		passed: true,
	});

	// Listening and reading full, the form full, then the message marks decide it: 35 raw points fail, 36 pass.
	for (const k of Object.keys(marks)) marks[k] = 0;
	assert.equal(MockService.getScore(paper, given, marks).passed, false);
	marks["2.1.3"] = 1; // greeting and closing, 1 point
	assert.deepEqual(MockService.getScore(paper, given, marks), {
		parts: [15, 15, 6, 0],
		points: 60,
		passed: true,
	});
	marks["2.1.3"] = 0.5;
	assert.equal(MockService.getScore(paper, given, marks).points, 59);
});
