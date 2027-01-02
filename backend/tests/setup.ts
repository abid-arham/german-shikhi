// Runs the real app against the sandbox's stand-in for bdapps, with a database of its own.
import { mock, type TestContext } from "node:test";
import { BDAPPS_LOGIN, createBdappsSandbox } from "../sandbox/bdapps";
import { prepareDatabase } from "../sandbox/database";
import { listen } from "../sandbox/listen";
import { createTicketKeys } from "../src/app/utils/ticketKeys";

export const START = Date.UTC(2027, 0, 1);
/** Made up. The server's own ones must not be in the repo. */
export const TEST_LOGIN = { phone: "01800000000", otp: "246810" };
const SITE = "https://site.example/app/";

interface IAnswer {
	status: number;
	code?: string;
	data: {
		referenceNo: string;
		ticket: string;
		status: string;
	};
}

const bdapps = createBdappsSandbox();

Object.assign(process.env, {
	DATABASE_URL: prepareDatabase("german_shikhi_test"),
	FRONTEND_URL: SITE,
	OTHER_FRONTEND_URL: "https://pages.example/app/",
	BEHIND_PROXY: "true",
	TICKET_PRIVATE_KEY: (await createTicketKeys()).privateKey,
	BDAPPS_BASE_URL: (await listen(bdapps.app)).url,
	...BDAPPS_LOGIN,
	TEST_PHONE: TEST_LOGIN.phone,
	TEST_OTP: TEST_LOGIN.otp,
});

// These read the settings above, so they come after them.
const { default: app } = await import("../src/app");
const { default: config } = await import("../src/app/config");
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

const open = (ticket: string) => ticketUtils.readTicket(ticket);

/** A clean start for one test, on 1 January 2027. */
export const setup = async (t: TestContext) => {
	mock.timers.enable({ apis: ["Date"], now: START });
	mock.method(console, "error", () => {});
	t.after(() => {
		mock.timers.reset();
		mock.restoreAll();
	});
	await prisma.subscriber.deleteMany();
	return {
		url,
		config,
		subscriptions: bdapps.statuses,
		ask,
		open,
	};
};
