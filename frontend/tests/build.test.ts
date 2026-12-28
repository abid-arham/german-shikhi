import assert from "node:assert/strict";
import {
	existsSync,
	mkdtempSync,
	readdirSync,
	readFileSync,
	rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { build } from "vite";

test("the built site has every file the service worker keeps, and no program file it misses", async (t) => {
	const folder = mkdtempSync(path.join(tmpdir(), "german-shikhi-"));
	t.after(() => rmSync(folder, { recursive: true }));
	await build({
		logLevel: "error",
		build: { outDir: folder, emptyOutDir: true, copyPublicDir: false },
	});

	const worker = readFileSync("src/worker/sw.ts", "utf8");
	const list = /const FILES = \[([^\]]+)/.exec(worker)?.[1] ?? "";
	const kept = [...list.matchAll(/"([^"]+)"/g)].map(([, file]) => file);
	assert.ok(kept.includes("app.js"));
	for (const file of kept) {
		assert.ok(
			existsSync(path.join(folder, file)) ||
				existsSync(path.join("public", file)),
			file,
		);
	}
	for (const file of readdirSync(folder)) {
		assert.ok(
			file === "sw.js" || kept.includes(file),
			`${file} is missing from sw.ts`,
		);
	}
});
