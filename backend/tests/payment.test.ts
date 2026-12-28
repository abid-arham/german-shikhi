import assert from "node:assert/strict";
import test, { mock } from "node:test";
import { SANDBOX_WALLET } from "../sandbox/bkash.page";
import { DAY } from "../src/app/utils/date";
import { START, setup } from "./setup";

const WALLET = SANDBOX_WALLET.slice(-4);

test("paying gives 30 days, once, and days left are kept", async (t) => {
	const { buy, comeBack, open, countCalls } = await setup(t);
	const { id } = await buy("pay");
	const [first, second] = await Promise.all([comeBack(id), comeBack(id)]); // the page loaded twice
	assert.equal((await open(first))?.until, START + 30 * DAY);
	assert.equal((await open(second))?.until, START + 30 * DAY);
	assert.equal(countCalls("/payment/execute"), 1);

	mock.timers.setTime(START + 25 * DAY);
	const next = await buy("pay", first.replace("ticket=", ""));
	assert.equal((await open(await comeBack(next.id)))?.until, START + 60 * DAY);
	assert.equal(
		countCalls("/auth/grant-token"),
		2,
		"signs in again only when the token has expired",
	);
});

test("no ticket for a cancelled, failed or made-up payment", async (t) => {
	const { buy, comeBack, countCalls } = await setup(t);
	const cancelled = await buy("cancel");
	assert.equal(await comeBack(cancelled.id, cancelled.status), "pay-cancel");
	const failed = await buy("fail");
	assert.equal(await comeBack(failed.id, failed.status), "pay-failed");
	assert.equal(await comeBack("made-up"), "pay-failed");
	assert.equal(countCalls("/payment/execute"), 0);
});

test("a customer who was told it failed is never charged later", async (t) => {
	const { startPayment, comeBack, countCalls } = await setup(t);
	const { id, page } = await startPayment();
	assert.equal(await comeBack(id), "pay-failed", "not approved at bKash");
	await fetch(page, {
		method: "POST",
		redirect: "manual",
		body: new URLSearchParams({ choice: "pay" }),
	});
	assert.equal(await comeBack(id), "pay-failed");
	assert.equal(countCalls("/payment/execute"), 1);
});

test("no ticket when bKash took another amount", async (t) => {
	const { bkash, buy, comeBack } = await setup(t);
	bkash.reportedAmount = "1.00";
	const { id } = await buy("pay");
	assert.equal(await comeBack(id), `pay-wait-${id}`);
});

test("a payment whose answer got lost is found again", async (t) => {
	const { ask, buy, comeBack, open, countCalls } = await setup(t);
	const { PaymentService } = await import(
		"../src/app/module/payment/payment.service"
	);
	const { prisma } = await import("../src/app/lib/prisma");

	const checked = await buy("lost");
	assert.equal(await comeBack(checked.id), `pay-wait-${checked.id}`);
	assert.ok(await open(await comeBack(checked.id)), "by checking again");

	const { id } = await buy("lost");
	assert.equal(await comeBack(id), `pay-wait-${id}`);
	await PaymentService.settleOpenPayments();
	const payment = await prisma.payment.findUnique({
		where: { bkashPaymentId: id },
	});
	const { data } = await ask("/payment/restore", {
		trxId: ` ${payment?.bkashTrxId?.toLowerCase()} `,
		wallet: WALLET,
	});
	assert.ok(await open(data.ticket), "by the server itself");
	assert.equal(countCalls("/payment/execute"), 2);
});

test("a ticket can be restored, but not guessed or handed around", async (t) => {
	const { ask, buy, comeBack, open } = await setup(t);
	const ticket = await open(await comeBack((await buy("pay")).id));
	const restore = (wallet: string, ip?: string) =>
		ask("/payment/restore", { trxId: ticket?.trx, wallet }, ip);

	assert.equal((await restore("9999")).code, "not-found");
	for (let phone = 2; phone <= 5; phone += 1) {
		assert.ok((await restore(WALLET)).data.ticket);
	}
	assert.equal((await restore(WALLET)).code, "phones");
	for (let guess = 0; guess < 4; guess += 1) {
		await restore("0000");
	}
	assert.equal((await restore(WALLET, "8.8.8.8")).status, 429);
});

test("an ended ticket can't be restored", async (t) => {
	const { ask, buy, comeBack, open } = await setup(t);
	const ticket = await open(await comeBack((await buy("pay")).id));
	mock.timers.setTime(START + 31 * DAY);
	const answer = await ask("/payment/restore", {
		trxId: ticket?.trx,
		wallet: WALLET,
	});
	assert.equal(answer.code, "ended");
});

test("after a refused bKash sign-in we wait, or bKash blocks us", async (t) => {
	const { bkash, ask, countCalls } = await setup(t);
	bkash.acceptsSignIn = false;
	assert.equal((await ask("/payment/create", {})).code, "server");
	const answer = await ask("/payment/create", {});
	assert.deepEqual([answer.status, answer.code], [503, "busy"]);
	assert.equal(countCalls("/auth/grant-token"), 1);
});
