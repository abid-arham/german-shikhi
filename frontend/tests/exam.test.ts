import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { EXAM } from "../src/app/module/exam/exam.data";
import { ExamService } from "../src/app/module/exam/exam.service";
import { LEVELS } from "../src/app/module/level/level.data";

test("every level has exam practice, and every question can be answered", () => {
	assert.equal(EXAM.length, LEVELS.length);
	for (const tasks of EXAM) {
		assert.ok(tasks.length >= 1);
		for (const t of tasks) {
			assert.ok(t.part && t.intro && t.questions.length, JSON.stringify(t));
			if (t.listen) assert.ok(t.text, t.part);
			for (const q of t.questions) {
				const [prompt] = q;
				assert.ok(prompt, t.part);
				if (ExamService.isGap(q))
					assert.ok(ExamService.isRight(q, q[1]), prompt); // a gap: its own answer counts
				else {
					const [, choices, answer] = q;
					assert.ok(
						choices.length >= 2 && new Set(choices).size === choices.length,
						prompt,
					);
					assert.ok(
						Number.isInteger(answer) && answer >= 0 && answer < choices.length,
						prompt,
					);
				}
			}
		}
	}
});

test("exam answers: the right choice, or typed text that matches", () => {
	assert.ok(ExamService.isRight(["Q", ["a", "b"], 1], 1));
	assert.ok(!ExamService.isRight(["Q", ["a", "b"], 1], 0));
	assert.ok(ExamService.isRight(["Vorname", "Rina"], " rina "));
	assert.ok(ExamService.isRight(["Anrede", "Liebe Anna"], "Liebe Anna,"));
	assert.ok(!ExamService.isRight(["Alter", "28"], "82"));
});
