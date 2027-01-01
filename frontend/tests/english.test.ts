import "./setup";
import assert from "node:assert/strict";
import test from "node:test";

localStorage.setItem("german-shikhi:language", "en");
const { isTranslated, t, toTitle } = await import(
	"../src/app/language/language"
);

test("English fills in the values, in its own order", () => {
	assert.equal(t`${"৭৫০"}টির মধ্যে ${12}টি শেখা`, "12 of 750 learned");
	assert.equal(t("শব্দ"), "Words");
	assert.equal(toTitle("পরিবার"), "Family");
});

test("one of something has no s", () => {
	assert.equal(t`${1} মিনিট`, "1 minute");
	assert.equal(t`${21} মিনিট`, "21 minutes");
});

test("values are translated too", () => {
	assert.equal(t`${"📖"} ${"শব্দ"}`, "📖 Words");
	assert.ok(isTranslated("📖 Words"));
});

test("German stays as it is", () => {
	assert.equal(t("Guten Tag"), "Guten Tag");
	assert.equal(isTranslated("Guten Tag"), false);
});
