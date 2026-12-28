import { dayOf, yesterdayOf } from "./date";

export interface IStreak {
	streak: number;
	lastDay?: string;
}

/** The streak after studying today: it grows on a new day right after the last one, and restarts after a gap. */
export const streakAfter = (
	{ streak, lastDay }: IStreak,
	now: number,
): IStreak => {
	const today = dayOf(now);
	if (lastDay === today) {
		return { streak, lastDay };
	}
	return {
		streak: lastDay === yesterdayOf(now) ? streak + 1 : 1,
		lastDay: today,
	};
};
