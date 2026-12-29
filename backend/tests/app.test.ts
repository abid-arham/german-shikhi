import assert from "node:assert/strict";
import test from "node:test";
import { setup } from "./setup";

test("wrong requests get the right status", async (t) => {
	const { url, ask } = await setup(t);
	assert.equal((await ask("/nothing", {})).status, 404);
	const empty = await ask("/subscription/refresh", {});
	assert.deepEqual([empty.status, empty.code], [400, "no-ticket"]);
	const long = await ask("/subscription/refresh", { ticket: "x".repeat(5000) });
	assert.equal(long.status, 413);

	const post = (type: string, body: string) =>
		fetch(`${url}/api/v1/subscription/refresh`, {
			method: "POST",
			headers: { "Content-Type": type },
			body,
		});
	assert.equal((await post("text/plain", "{}")).status, 415);
	assert.equal((await post("application/json", "{")).status, 400);
});

test("only the course's own site may read the answers, and nobody keeps them", async (t) => {
	const { url } = await setup(t);
	const { headers } = await fetch(url);
	assert.equal(
		headers.get("access-control-allow-origin"),
		"https://site.example",
	);
	assert.equal(headers.get("cache-control"), "no-store");
	assert.equal(headers.get("x-powered-by"), null);
});
