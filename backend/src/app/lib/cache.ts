import { prisma } from "./prisma";

/** The kept value, unless it has expired. */
const get = async (key: string) => {
	const entry = await prisma.cacheEntry.findUnique({ where: { key } });
	return entry && entry.expiresAt.getTime() > Date.now() ? entry.value : null;
};

const set = async (key: string, value: string, expiresAt: Date) => {
	await prisma.cacheEntry.upsert({
		where: { key },
		create: { key, value, expiresAt },
		update: { value, expiresAt },
	});
};

export const cache = { get, set };
