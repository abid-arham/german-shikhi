import { execFileSync } from "node:child_process";
import config from "./config";

/** Creates this database if needed and brings its tables up to date. It's never the one that DATABASE_URL names. */
export const prepareDatabase = (name: string) => {
	const url = `${config.database_server}/${name}`;
	execFileSync("npx", ["prisma", "migrate", "deploy"], {
		env: { ...process.env, DATABASE_URL: url },
		stdio: ["ignore", "ignore", "inherit"],
	});
	return url;
};
