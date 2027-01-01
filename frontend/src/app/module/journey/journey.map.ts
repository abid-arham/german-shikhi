import { t, toTitle } from "../../language/language";
import { go } from "../../lib/router";
import { state } from "../../lib/store";
import type { TIconName } from "../../utils/dom";
import { h, icon } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { LEVELS } from "../level/level.data";
import type { ILevel } from "../level/level.interface";
import { LevelService } from "../level/level.service";
import { JourneyService } from "./journey.service";

interface IStop {
	town: string;
	line: string;
	status: string;
	kind: "passed" | "now" | "locked";
	hash: string;
}

const ICONS: Record<IStop["kind"], TIconName> = {
	passed: "check",
	now: "train",
	locked: "lock",
};

const stopRow = ({ town, line, status, kind, hash }: IStop) =>
	h(
		"li",
		{ className: `stop ${kind}` },
		h("span", { className: "dot" }, icon(ICONS[kind])),
		h(
			"button",
			{
				type: "button",
				className: "town",
				disabled: kind === "locked",
				onclick: () => go(hash),
			},
			h(
				"span",
				{},
				h("b", { lang: "de", textContent: town }),
				h("small", { textContent: line }),
			),
			h("span", { textContent: status }),
		),
	);

const levelStop = ({ town, title }: ILevel, level: number): IStop => {
	const { open, passed, words } = LevelService.getLevel(level);
	const learned = words.filter((word) => state.cards[word.de]).length;
	const stop = {
		town,
		line: t`লেভেল ${formatNumber(level + 1)} · ${toTitle(title)}`,
		hash: `#level-${level + 1}`,
	};
	if (passed) {
		return { ...stop, kind: "passed", status: "পাস" };
	}
	if (open) {
		return {
			...stop,
			kind: "now",
			status: t`${formatNumber(learned)}/${formatNumber(words.length)} শব্দ`,
		};
	}
	return { ...stop, kind: "locked", status: "" };
};

const mockStop = (): IStop => {
	const best =
		state.mockBest === undefined ? "" : t`সেরা ${formatNumber(state.mockBest)}`;
	return {
		town: "Berlin",
		line: "শেষ স্টেশন · Goethe A1 মক পরীক্ষা",
		kind: JourneyService.findNextStep() ? "locked" : "now",
		status: state.mock ? "চলছে" : best,
		hash: "#mock",
	};
};

/** The route from Frankfurt to Berlin, with the towns that are open. */
const routeMap = () =>
	h(
		"section",
		{ className: "list" },
		h("h2", { textContent: "যাত্রাপথ" }),
		h(
			"ol",
			{ className: "route" },
			...[...LEVELS.map(levelStop), mockStop()].map(stopRow),
		),
	);

export const JourneyMap = { routeMap };
