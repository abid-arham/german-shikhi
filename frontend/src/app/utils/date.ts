export const DAY = 86400000;

/** The local calendar day, written as 2026-12-23. */
export const dayOf = (time: number) =>
	new Date(time).toLocaleDateString("en-CA");

export const yesterdayOf = (time: number) => {
	const date = new Date(time);
	return dayOf(date.setDate(date.getDate() - 1));
};

export const startOfDay = (time: number) => new Date(time).setHours(0, 0, 0, 0);
