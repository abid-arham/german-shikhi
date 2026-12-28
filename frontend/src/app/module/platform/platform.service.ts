import type { ITownInView } from "../../components/scenery";
import { LEVELS } from "../level/level.data";
import { LevelService } from "../level/level.service";

const TOWNS_ON_PHONES = 2;
const TOWNS_ON_MOST = 4;
const TOWNS_AT_MOST = 7;

/** The level the learner has reached. */
const getCurrentLevel = () => {
	const level = LEVELS.findIndex(
		(_level, index) => !LevelService.getLevel(index).passed,
	);
	return level === -1 ? LEVELS.length - 1 : level;
};

/** The towns under a task: the level's own and the next, and as many around them as the screen has room for. */
const getTownsInView = (level: number): ITownInView[] => {
	const route = [
		...LEVELS.map(({ town }) => town),
		LevelService.townAfter(LEVELS.length - 1),
	];
	const pick = (size: number) => {
		const first = Math.min(level, route.length - size);
		return route.slice(first, first + size);
	};
	const near = pick(TOWNS_ON_PHONES);
	const mid = pick(TOWNS_ON_MOST);
	const reachOf = (town: string) => {
		if (near.includes(town)) {
			return "near";
		}
		return mid.includes(town) ? "mid" : "far";
	};
	return pick(TOWNS_AT_MOST).map((town) => ({ town, reach: reachOf(town) }));
};

export const PlatformService = { getCurrentLevel, getTownsInView };
