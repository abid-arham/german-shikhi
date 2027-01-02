import { fillSettingsBar } from "./app/components/settingsBar";
import { language, t } from "./app/language/language";
import { useRoutes } from "./app/lib/router";
import { fillMenu, nameMenu } from "./app/lib/screen";
import { GrammarRoutes } from "./app/module/grammar/grammar.route";
import { JourneyRoutes } from "./app/module/journey/journey.route";
import { LandingRoutes } from "./app/module/landing/landing.route";
import { LevelRoutes } from "./app/module/level/level.route";
import { MockRoutes } from "./app/module/mock/mock.route";
import { PlanRoutes } from "./app/module/plan/plan.route";
import { PracticeRoutes } from "./app/module/practice/practice.route";
import { SoundRoutes } from "./app/module/sound/sound.route";
import { TicketRoutes } from "./app/module/ticket/ticket.route";
import { TicketService } from "./app/module/ticket/ticket.service";
import { WordRoutes } from "./app/module/word/word.route";
import type { TIconName } from "./app/utils/dom";
import { h, icon } from "./app/utils/dom";

const MENU: [page: string, icon: TIconName, label: string][] = [
	["today", "route", "যাত্রা"],
	["practice", "hall", "অনুশীলন"],
	["words", "book", "শব্দ"],
	["plan", "ticket", "প্ল্যান"],
];

/** index.html is in Bangla. */
const translatePage = () => {
	document.documentElement.lang = language;
	document.title = t("জার্মান শিখি: বাংলায় জার্মান A1");
	nameMenu(t("প্রধান মেনু"));
};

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

	translatePage();
	fillSettingsBar();
	fillMenu(
		TicketService.isMember,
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
