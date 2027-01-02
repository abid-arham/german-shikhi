import assert from "node:assert/strict";
import test, { mock } from "node:test";
import { SANDBOX_OTP } from "../sandbox/bdapps";
import { DAY } from "../src/app/utils/date";
import { START, setup, TEST_LOGIN } from "./setup";

test("a subscription opens the course until it's stopped", async (t) => {
	const { ask, open, subscriptions } = await setup(t);
	const { data: sent } = await ask("/subscription/request-otp", {
		phone: "+880 1812-345678",
	});
	const verify = (otp: string) =>
		ask("/subscription/verify-otp", { referenceNo: sent.referenceNo, otp });
	assert.equal((await verify("9999")).code, "code");

	const { ticket } = (await verify(SANDBOX_OTP)).data;
	assert.equal((await open(ticket))?.until, START + 7 * DAY);
	const [masked] = subscriptions.keys();
	assert.ok(
		!JSON.stringify(await open(ticket)).includes(masked),
		"the ticket doesn't hold the phone number, not even masked",
	);

	const refresh = async () =>
		(await ask("/subscription/refresh", { ticket })).data;
	mock.timers.setTime(START + 8 * DAY);
	assert.equal(
		(await open((await refresh()).ticket))?.until,
		START + 15 * DAY,
		"an ended ticket can still be renewed",
	);
	subscriptions.set(masked, "PENDING CHARGE.");
	assert.deepEqual(await refresh(), { status: "pending" });
	subscriptions.set(masked, "REGISTERED.");
	assert.deepEqual((await ask("/subscription/cancel", { ticket })).data, {
		status: "ended",
	});
	assert.deepEqual(await refresh(), { status: "ended" });
});

test("a number without balance gets no open course", async (t) => {
	const { ask, open } = await setup(t);
	const { data } = await ask("/subscription/request-otp", {
		phone: "01612345000",
	});
	const answer = await ask("/subscription/verify-otp", {
		referenceNo: data.referenceNo,
		otp: SANDBOX_OTP,
	});
	assert.equal((await open(answer.data.ticket))?.until, START);
});

test("wrong numbers and tickets are refused", async (t) => {
	const { ask } = await setup(t);
	const request = async (phone: string) =>
		(await ask("/subscription/request-otp", { phone })).code;
	assert.equal(await request("12345"), "phone");
	assert.equal(await request("01712345678"), "refused", "Grameenphone");
	const refresh = await ask("/subscription/refresh", { ticket: "x.y" });
	assert.equal(refresh.code, "no-ticket");
});

test("one number doesn't get SMS after SMS", async (t) => {
	const { ask } = await setup(t);
	const request = (ip: string) =>
		ask("/subscription/request-otp", { phone: "01887654321" }, ip);
	for (let attempt = 0; attempt < 3; attempt += 1) {
		assert.ok((await request(`7.7.7.${attempt}`)).data.referenceNo);
	}
	const answer = await request("7.7.7.9");
	assert.deepEqual([answer.status, answer.code], [429, "slow-down"]);
});

test("a message from bdapps is accepted, but opens and ends nothing", async (t) => {
	const { url, ask, subscriptions } = await setup(t);
	const log = mock.method(console, "log", () => {});
	const { data: sent } = await ask("/subscription/request-otp", {
		phone: "01812345678",
	});
	const { data } = await ask("/subscription/verify-otp", {
		referenceNo: sent.referenceNo,
		otp: SANDBOX_OTP,
	});
	const [masked] = subscriptions.keys();
	const notify = async (body: string, type = "application/json") => {
		const response = await fetch(`${url}/api/v1/bdapps/subscription`, {
			method: "POST",
			headers: { "Content-Type": type },
			body,
		});
		assert.equal(response.status, 200);
		assert.equal((await response.json()).statusCode, "S1000");
	};

	await notify(
		JSON.stringify({ subscriberId: masked, status: "UNREGISTERED" }),
	);
	const refresh = await ask("/subscription/refresh", { ticket: data.ticket });
	assert.equal(refresh.data.status, "active");

	await notify(JSON.stringify({ status: "8801812345678\nmade up" }));
	await notify("status=REGISTERED", "application/x-www-form-urlencoded");
	assert.deepEqual(
		log.mock.calls.map((call) => call.arguments[0]),
		[
			"bdapps notification: UNREGISTERED",
			"bdapps notification: no status",
			"bdapps notification: no status",
		],
	);
});

test("an SMS, USSD or CaaS message is accepted, and nothing of it is logged", async (t) => {
	const { url } = await setup(t);
	const log = mock.method(console, "log", () => {});
	for (const path of ["sms", "ussd", "caas"]) {
		const response = await fetch(`${url}/api/v1/bdapps/${path}`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				sourceAddress: "tel:8801812345678",
				message: "hello",
			}),
		});
		assert.equal(response.status, 200);
		assert.equal((await response.json()).statusCode, "S1000");
	}
	assert.equal(log.mock.callCount(), 0);
});

test("before bdapps' login is set, only the test number gets in", async (t) => {
	const { ask, open, config, subscriptions } = await setup(t);
	const { bdapps_app_id, test_phone } = config;
	t.after(() => Object.assign(config, { bdapps_app_id, test_phone }));
	config.bdapps_app_id = "";
	const before = subscriptions.size;

	const other = await ask("/subscription/request-otp", {
		phone: "01812345678",
	});
	assert.deepEqual([other.status, other.code], [503, "not-yet"]);
	const madeUp = await ask("/subscription/verify-otp", {
		referenceNo: "made-up",
		otp: TEST_LOGIN.otp,
	});
	assert.equal(madeUp.code, "not-yet");

	const { data: sent } = await ask("/subscription/request-otp", {
		phone: TEST_LOGIN.phone,
	});
	const verify = (otp: string) =>
		ask("/subscription/verify-otp", { referenceNo: sent.referenceNo, otp });
	assert.equal((await verify("9999")).code, "code");
	const { ticket } = (await verify(TEST_LOGIN.otp)).data;
	assert.equal((await open(ticket))?.until, START + 7 * DAY);

	const refresh = async () =>
		(await ask("/subscription/refresh", { ticket })).data.status;
	assert.equal(await refresh(), "active");
	const cancel = await ask("/subscription/cancel", { ticket });
	assert.equal(cancel.data.status, "ended");
	assert.equal(subscriptions.size, before, "bdapps never hears of it");

	config.test_phone = "";
	assert.equal(await refresh(), "ended", "switched off again");
	const closed = await ask("/subscription/request-otp", {
		phone: TEST_LOGIN.phone,
	});
	assert.equal(closed.code, "not-yet");
});

test("the test number's code can't be tried for ever", async (t) => {
	const { ask } = await setup(t);
	const { data } = await ask("/subscription/request-otp", {
		phone: TEST_LOGIN.phone,
	});
	const verify = (otp: string) =>
		ask("/subscription/verify-otp", { referenceNo: data.referenceNo, otp });
	for (let attempt = 0; attempt < 5; attempt += 1) {
		assert.equal((await verify("9999")).code, "code");
	}
	assert.equal((await verify(TEST_LOGIN.otp)).code, "slow-down");
});

test("a third device logs out the first one", async (t) => {
	const { ask } = await setup(t);
	const logIn = async (phone: string, otp: string) => {
		const { data } = await ask("/subscription/request-otp", { phone });
		const { referenceNo } = data;
		const answer = await ask("/subscription/verify-otp", { referenceNo, otp });
		return answer.data.ticket;
	};
	const check = async (ticket: string) => {
		const answer = await ask("/subscription/refresh", { ticket });
		return answer.code ?? answer.data.status;
	};
	const phone = "01811112222";
	const first = await logIn(phone, SANDBOX_OTP);
	const second = await logIn(phone, SANDBOX_OTP);
	const other = await logIn("01811113333", SANDBOX_OTP);
	assert.equal(await check(first), "active", "two are fine");

	const third = await logIn(phone, SANDBOX_OTP);
	assert.equal(await check(first), "logged-out");
	assert.equal(await check(second), "active");
	assert.equal(await check(third), "active");
	assert.equal(await check(other), "active", "another number's own");
	const cancel = await ask("/subscription/cancel", { ticket: first });
	assert.deepEqual([cancel.status, cancel.code], [403, "logged-out"]);
	assert.equal(await check(third), "active", "it can't stop the others");

	const renewed = await ask("/subscription/refresh", { ticket: second });
	assert.equal(await check(renewed.data.ticket), "active");

	const tests: string[] = [];
	for (let device = 0; device < 4; device += 1) {
		tests.push(await logIn(TEST_LOGIN.phone, TEST_LOGIN.otp));
	}
	assert.equal(await check(tests[0]), "active", "the test number has no limit");
});

test("logging out frees a place and keeps the subscription", async (t) => {
	const { ask, subscriptions } = await setup(t);
	const phone = "01811114444";
	const logIn = async () => {
		const { data } = await ask("/subscription/request-otp", { phone });
		const { referenceNo } = data;
		const otp = SANDBOX_OTP;
		const answer = await ask("/subscription/verify-otp", { referenceNo, otp });
		return answer.data.ticket;
	};
	const check = async (ticket: string) => {
		const answer = await ask("/subscription/refresh", { ticket });
		return answer.code ?? answer.data.status;
	};
	const first = await logIn();
	const second = await logIn();
	const logOut = await ask("/subscription/logout", { ticket: second });
	assert.equal(logOut.status, 200);
	assert.equal(await check(second), "logged-out");
	assert.ok([...subscriptions.values()].includes("REGISTERED."));

	const third = await logIn();
	assert.equal(await check(first), "active", "its place wasn't needed");
	assert.equal(await check(third), "active");
});
