import { useRoutes } from "./app/lib/router";
import { fillMenu } from "./app/lib/screen";
import { GrammarRoutes } from "./app/module/grammar/grammar.route";
import { JourneyRoutes } from "./app/module/journey/journey.route";
import { LandingRoutes } from "./app/module/landing/landing.route";
import { LevelRoutes } from "./app/module/level/level.route";
import { MockRoutes } from "./app/module/mock/mock.route";
import { PlanRoutes } from "./app/module/plan/plan.route";
import { PracticeRoutes } from "./app/module/practice/practice.route";
import { SoundRoutes } from "./app/module/sound/sound.route";
import { TicketRoutes } from "./app/module/ticket/ticket.route";
import { WordRoutes } from "./app/module/word/word.route";
import type { TIconName } from "./app/utils/dom";
import { h, icon } from "./app/utils/dom";

const MENU: [page: string, icon: TIconName, label: string][] = [
	["today", "route", "যাত্রা"],
	["practice", "hall", "অনুশীলন"],
	["words", "book", "শব্দ"],
	["plan", "ticket", "প্ল্যান"],
];

/** Sets up every module's pages and the menu. */
export const createApp = () => {
	useRoutes(LandingRoutes);
	useRoutes(JourneyRoutes);
	useRoutes(LevelRoutes);
	useRoutes(GrammarRoutes);
	useRoutes(SoundRoutes);
	useRoutes(PracticeRoutes);
	useRoutes(WordRoutes);
	useRoutes(MockRoutes);
	useRoutes(PlanRoutes);
	useRoutes(TicketRoutes);

	fillMenu(
		...MENU.map(([page, pic, label]) =>
			h(
				"a",
				{ href: `#${page}` },
				icon(pic),
				h("span", { textContent: label }),
			),
		),
	);
};
