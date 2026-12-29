import assert from "node:assert/strict";
import test from "node:test";
import { setup } from "./setup";

test("a ticket opens only with our signature", async (t) => {
	const { open } = await setup(t);
	const { ticketUtils } = await import("../src/app/utils/ticket");
	const good = await ticketUtils.signTicket({ until: 5, sub: "X" });
	assert.deepEqual(await open(good), { until: 5, sub: "X" });

	const [, signature] = good.split(".");
	const forged = Buffer.from('{"until":9e15}').toString("base64url");
	assert.equal(await open(`${forged}.${signature}`), null);
	for (const bad of ["", "x", "a.b"]) {
		assert.equal(await open(bad), null);
	}
});

test("the app's own check accepts the backend's tickets", async (t) => {
	await setup(t);
	const { ticketUtils } = await import("../src/app/utils/ticket");
	const ticket = await ticketUtils.signTicket({ until: 5, gift: true });
	const [body, signature] = ticket.split(".");
	const key = await crypto.subtle.importKey(
		"raw",
		Buffer.from(await ticketUtils.getPublicKey(), "base64url"),
		{ name: "ECDSA", namedCurve: "P-256" },
		false,
		["verify"],
	);
	assert.ok(
		await crypto.subtle.verify(
			{ name: "ECDSA", hash: "SHA-256" },
			key,
			Buffer.from(signature, "base64url"),
			new TextEncoder().encode(body),
		),
	);
});
