import "./setup";
import assert from "node:assert/strict";
import test from "node:test";
import { GameService } from "../src/app/module/game/game.service";
import { WORDS } from "../src/app/module/level/level.data";
import { numberInGerman, typedNumber } from "../src/app/utils/number";

test("numbers in German, and typed answers in either script", () => {
	assert.deepEqual(
		[0, 1, 7, 12, 16, 17, 20, 21, 47, 66, 77, 99].map(numberInGerman),
		[
			"null",
			"eins",
			"sieben",
			"zwölf",
			"sechzehn",
			"siebzehn",
			"zwanzig",
			"einundzwanzig",
			"siebenundvierzig",
			"sechsundsechzig",
			"siebenundsiebzig",
			"neunundneunzig",
		],
	);
	assert.deepEqual(
		["৪৭", "47", " 4 7 ", "৪7"].map(typedNumber),
		[47, 47, 47, 47],
	);
	assert.ok(Number.isNaN(typedNumber("abc")));
});

test("article tips are never wrong about a word of the course", () => {
	for (const { de } of WORDS.filter((w) => /^(der|die|das) /.test(w.de))) {
		const tip = GameService.articleTip(de);
		if (tip) assert.equal(tip.article, de.slice(0, 3), de);
	}
	assert.deepEqual(GameService.articleTip("die Wohnung"), {
		ending: "ung",
		article: "die",
	});
	assert.equal(GameService.articleTip("der Tisch"), null);
});
