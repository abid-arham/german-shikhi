import { execFileSync } from "node:child_process";

const SERVER = "postgresql://german:german@localhost:5434";

/** Creates this database if needed and brings its tables up to date. It's never the one that DATABASE_URL names. */
export const prepareDatabase = (name: string) => {
	const url = `${SERVER}/${name}`;
	execFileSync("npx", ["prisma", "migrate", "deploy"], {
		env: { ...process.env, DATABASE_URL: url },
		stdio: ["ignore", "ignore", "inherit"],
	});
	return url;
};
