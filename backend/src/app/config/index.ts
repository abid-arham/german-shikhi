import path from "node:path";
import dotenv from "dotenv";

dotenv.config({ path: path.join(process.cwd(), ".env"), quiet: true });

const required = (name: string) => {
	const value = process.env[name];
	if (!value) {
		throw new Error(`Missing setting: ${name}. See .env.example`);
	}
	return value;
};

/** Needed only when this way to pay is switched on. */
const requiredWith = (isOn: string | undefined, name: string) =>
	isOn ? required(name) : "";

const { BKASH_BASE_URL, BDAPPS_APP_ID } = process.env;

export default {
	node_env: process.env.NODE_ENV,
	port: Number(process.env.PORT) || 5000,
	database_url: required("DATABASE_URL"),
	frontend_url: required("FRONTEND_URL"),
	backend_url: required("BACKEND_URL"),
	behind_proxy: process.env.BEHIND_PROXY === "true",
	ticket_private_key: required("TICKET_PRIVATE_KEY"),
	/** One bKash payment, in taka, and the days it buys. Shown by the frontend, so change it there too. */
	ticket_price: 150,
	ticket_days: 30,
	bkash_base_url: BKASH_BASE_URL ?? "",
	bkash_username: requiredWith(BKASH_BASE_URL, "BKASH_USERNAME"),
	bkash_password: requiredWith(BKASH_BASE_URL, "BKASH_PASSWORD"),
	bkash_app_key: requiredWith(BKASH_BASE_URL, "BKASH_APP_KEY"),
	bkash_app_secret: requiredWith(BKASH_BASE_URL, "BKASH_APP_SECRET"),
	bdapps_base_url:
		process.env.BDAPPS_BASE_URL || "https://developer.bdapps.com",
	bdapps_app_id: BDAPPS_APP_ID ?? "",
	bdapps_password: requiredWith(BDAPPS_APP_ID, "BDAPPS_PASSWORD"),
};
