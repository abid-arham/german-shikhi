// Runs the real app against the sandbox's stand-ins for bKash and bdapps, with a database of its own.
import assert from "node:assert/strict";
import { mock, type TestContext } from "node:test";
import { BDAPPS_LOGIN, createBdappsSandbox } from "../sandbox/bdapps";
import { BKASH_LOGIN, createBkashSandbox } from "../sandbox/bkash";
import type { TCheckoutChoice } from "../sandbox/bkash.interface";
import { prepareDatabase } from "../sandbox/database";
import { listen } from "../sandbox/listen";
import { createTicketKeys } from "../src/app/utils/ticketKeys";

export const START = Date.UTC(2027, 0, 1);
const SITE = "https://site.example/app/";

interface IAnswer {
	status: number;
	code?: string;
	data: {
		paymentUrl: string;
		referenceNo: string;
		ticket: string;
		status: string;
	};
}

const bkash = createBkashSandbox();
const bdapps = createBdappsSandbox();

Object.assign(process.env, {
	DATABASE_URL: prepareDatabase("german_shikhi_test"),
	FRONTEND_URL: SITE,
	BACKEND_URL: "https://pay.example",
	BEHIND_PROXY: "true",
	TICKET_PRIVATE_KEY: (await createTicketKeys()).privateKey,
	BKASH_BASE_URL: (await listen(bkash.app)).url,
	...BKASH_LOGIN,
	BDAPPS_BASE_URL: (await listen(bdapps.app)).url,
	...BDAPPS_LOGIN,
});

// These read the settings above, so they come after them.
const { default: app } = await import("../src/app");
const { prisma } = await import("../src/app/lib/prisma");
const { ticketUtils } = await import("../src/app/utils/ticket");
const { url } = await listen(app);

/** Sends a request the way the app does. Each address has its own rate limits. */
const ask = async (
	path: string,
	body: object,
	ip = "9.9.9.9",
): Promise<IAnswer> => {
	const response = await fetch(`${url}/api/v1${path}`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			"X-Forwarded-For": `1.1.1.1, ${ip}`,
		},
		body: JSON.stringify(body),
	});
	return { ...(await response.json()), status: response.status };
};

const follow = async (address: string, options?: RequestInit) => {
	const response = await fetch(address, { redirect: "manual", ...options });
	return response.headers.get("location") ?? "";
};

/** Comes back from bKash. Gives the part of the app's address after #. */
const comeBack = async (paymentID: string, status = "success") => {
	const query = new URLSearchParams({ paymentID, status });
	const location = await follow(`${url}/api/v1/payment/callback?${query}`);
	assert.ok(location.startsWith(`${SITE}#`));
	return location.slice(SITE.length + 1);
};

/** Starts a payment and gives its id at bKash. */
const startPayment = async (ticket?: string) => {
	const { data } = await ask("/payment/create", { ticket });
	return { page: data.paymentUrl, id: data.paymentUrl.split("/").at(-1) ?? "" };
};

/** Buys a ticket the way a customer does, with a button on the pay page. */
const buy = async (choice: TCheckoutChoice, ticket?: string) => {
	const { page, id } = await startPayment(ticket);
	const callback = await follow(page, {
		method: "POST",
		body: new URLSearchParams({ choice }),
	});
	const status = new URL(callback).searchParams.get("status") ?? "";
	return { id, status };
};

const open = (hash: string) =>
	ticketUtils.readTicket(hash.replace("ticket=", ""));

const countCalls = (path: string) =>
	bkash.state.calls.filter((call) => call === path).length;

/** A clean start for one test, on 1 January 2027. */
export const setup = async (t: TestContext) => {
	mock.timers.enable({ apis: ["Date"], now: START });
	mock.method(console, "error", () => {});
	t.after(() => {
		mock.timers.reset();
		mock.restoreAll();
	});
	Object.assign(bkash.state, {
		acceptsSignIn: true,
		reportedAmount: undefined,
		calls: [],
	});
	await prisma.$transaction([
		prisma.payment.deleteMany(),
		prisma.subscriber.deleteMany(),
		prisma.cacheEntry.deleteMany(),
	]);
	return {
		url,
		bkash: bkash.state,
		subscriptions: bdapps.statuses,
		ask,
		comeBack,
		startPayment,
		buy,
		open,
		countCalls,
	};
};
