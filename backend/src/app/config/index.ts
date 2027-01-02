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

/** Needed only when subscriptions are switched on. */
const requiredWith = (isOn: string | undefined, name: string) =>
	isOn ? required(name) : "";

const { BDAPPS_APP_ID, OTHER_FRONTEND_URL, TEST_PHONE } = process.env;

export default {
	node_env: process.env.NODE_ENV,
	port: Number(process.env.PORT) || 5000,
	database_url: required("DATABASE_URL"),
	frontend_url: required("FRONTEND_URL"),
	/** Another address of the same course, such as GitHub Pages. */
	other_frontend_url: OTHER_FRONTEND_URL ?? "",
	behind_proxy: process.env.BEHIND_PROXY === "true",
	ticket_private_key: required("TICKET_PRIVATE_KEY"),
	bdapps_base_url:
		process.env.BDAPPS_BASE_URL || "https://developer.bdapps.com",
	bdapps_app_id: BDAPPS_APP_ID ?? "",
	bdapps_password: requiredWith(BDAPPS_APP_ID, "BDAPPS_PASSWORD"),
	test_phone: TEST_PHONE ?? "",
	test_otp: requiredWith(TEST_PHONE, "TEST_OTP"),
};
