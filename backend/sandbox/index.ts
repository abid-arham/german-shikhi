// Tries out buying the course on this computer, before there's a bKash or bdapps account: npm run dev:pay or docker compose up
// The app and the backend are the real ones. Only bKash and bdapps are stand-ins.
import { execFileSync, spawn } from "node:child_process";
import path from "node:path";
import { createTicketKeys } from "../src/app/utils/ticketKeys";
import { BDAPPS_LOGIN, createBdappsSandbox, SANDBOX_OTP } from "./bdapps";
import { BKASH_LOGIN, createBkashSandbox } from "./bkash";
import { SANDBOX_WALLET } from "./bkash.page";
import config from "./config";
import { prepareDatabase } from "./database";
import { listen } from "./listen";

const FRONTEND_URL = `http://localhost:${config.frontend_port}/`;
const BACKEND_URL = `http://localhost:${config.backend_port}`;

const startFrontend = (publicKey: string) => {
	const cwd = path.join(import.meta.dirname, "../../frontend");
	const env = {
		...process.env,
		VITE_API_URL: BACKEND_URL,
		VITE_PAY_WAYS: "bkash,bdapps",
		VITE_TICKET_PUBLIC_KEY: publicKey,
	};
	// Docker shows the files that would be published. Otherwise changes in the code show at once.
	if (config.in_docker) {
		execFileSync("npx", ["vite", "build", "--logLevel", "warn"], {
			cwd,
			env,
			stdio: "inherit",
		});
	}
	const frontend = spawn(
		"npx",
		[
			"vite",
			...(config.in_docker ? ["preview"] : []),
			"--host",
			config.host,
			"--port",
			String(config.frontend_port),
			"--strictPort",
		],
		{ cwd, env, stdio: ["ignore", "ignore", "inherit"] },
	);
	frontend.on("exit", (code) => process.exit(code ?? 0));
	process.on("exit", () => frontend.kill());
};

const main = async () => {
	const databaseUrl = prepareDatabase(config.database_name);
	const bkash = await listen(createBkashSandbox().app, config.bkash_port);
	const bdapps = await listen(createBdappsSandbox().app, config.bdapps_port);
	const { privateKey, publicKey } = await createTicketKeys();

	Object.assign(process.env, {
		PORT: String(config.backend_port),
		DATABASE_URL: databaseUrl,
		FRONTEND_URL,
		BACKEND_URL,
		TICKET_PRIVATE_KEY: privateKey,
		BKASH_BASE_URL: bkash.url,
		...BKASH_LOGIN,
		BDAPPS_BASE_URL: bdapps.url,
		...BDAPPS_LOGIN,
	});
	await import("../src/server"); // reads the settings above, so it comes after them
	startFrontend(publicKey);

	console.log(`
Open ${FRONTEND_URL}#plan and buy a ticket. No real money, no real bKash, no SMS.
  Robi or Cirkle: any 018 or 016 number, and the code ${SANDBOX_OTP}. Ending in 000: no balance.
  bKash:          choose on the test page what happens. To bring a ticket back, use its TrxID and ${SANDBOX_WALLET.slice(-4)}.
Tickets from an earlier start don't open: every start has a new signing key. Ctrl+C stops everything.
`);
};

for (const signal of ["SIGINT", "SIGTERM"] as const) {
	process.on(signal, () => process.exit(0));
}

main().catch((error) => {
	console.error("The sandbox couldn't start:", error);
	console.error("Is the database running? Start it with: npm run db:up");
	process.exit(1);
});
