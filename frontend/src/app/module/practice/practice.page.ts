import { stats } from "../../components/progress";
import { taskRow } from "../../components/taskRow";
import { t } from "../../language/language";
import { go } from "../../lib/router";
import { setLayout, show } from "../../lib/screen";
import type { TIconName } from "../../utils/dom";
import { h, icon } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { CHATS } from "../chat/chat.data";
import type { IChat } from "../chat/chat.interface";
import { ChatPage } from "../chat/chat.page";
import { GAMES } from "../game/game.data";
import type { IGame, TGameId } from "../game/game.interface";
import { GamePage } from "../game/game.page";
import { GameService } from "../game/game.service";
import { GRAMMAR } from "../grammar/grammar.data";
import type { IGrammarLesson } from "../grammar/grammar.interface";
import { InsightPage } from "../insight/insight.page";
import { JourneyService } from "../journey/journey.service";
import { LEVELS } from "../level/level.data";
import { LevelService } from "../level/level.service";
import { STORIES } from "../story/story.data";
import type { IStory } from "../story/story.interface";
import { StoryPage } from "../story/story.page";

const gameButton = (
	picture: string,
	title: string,
	about: string,
	onclick: () => void,
) =>
	h(
		"button",
		{ type: "button", className: "soft game", onclick },
		h("span", { className: "pic", textContent: picture }),
		h(
			"span",
			{},
			h("b", { textContent: title }),
			h("small", { textContent: about }),
		),
		icon("play"),
	);

const gameRows = () =>
	(Object.entries(GAMES) as [TGameId, IGame][]).map(([id, game]) => {
		const best = GameService.getBest(id);
		return gameButton(
			game.icon,
			game.label,
			best ? t`আপনার সেরা: ${formatNumber(best)}` : game.about,
			() => GamePage.startGame(id),
		);
	});

/** Chats and episodes of a level open once its lessons are done. The first ones are always open. */
const isOpen = (level: number, done: boolean) => {
	const current = LevelService.getLevel(level);
	return level === 0 || done || (current.open && current.story);
};

const chatRow = ({ pic, title }: IChat, level: number) => {
	const done = LevelService.isTaskDone(level, "chat");
	return taskRow(t`${pic} ${LEVELS[level].town}: ${title}`, {
		done,
		open: isOpen(level, done),
		again: true,
		onclick: () => ChatPage.startChat(level),
	});
};

/** The open rows and the next one. The rest are folded away. */
const foldLocked = (rows: HTMLButtonElement[], unit: string) => {
	const shown = rows.filter((row) => !row.disabled).length + 1;
	const hidden = rows.slice(shown);
	return [
		...rows.slice(0, shown),
		hidden.length
			? h(
					"details",
					{},
					h("summary", {
						textContent: t`আরও ${formatNumber(hidden.length)}টি ${unit}`,
					}),
					h("div", { className: "list inside" }, ...hidden),
				)
			: null,
	];
};

const chatList = () =>
	h(
		"section",
		{ className: "list" },
		h("h2", { textContent: "রিনার সঙ্গে আলাপ" }),
		h("p", {
			className: "small",
			textContent:
				"রিনা জার্মানে কথা বলবেন, আপনি উত্তর বেছে নেবেন। প্রতিটি শহরের পাঠ শেষ করলে সেখানকার আলাপ খোলে।",
		}),
		...foldLocked(CHATS.map(chatRow), "আলাপ"),
	);

const storyRow = ({ pic, title }: IStory, level: number) => {
	const done = LevelService.isTaskDone(level, "story");
	return taskRow(t`${pic} ${formatNumber(level + 1)}. ${title}`, {
		done,
		open: isOpen(level, done),
		again: true,
		onclick: () => StoryPage.startStory(level, JourneyService.startNextStep),
	});
};

const storyList = () =>
	h(
		"section",
		{ className: "list" },
		h("h2", { textContent: "গল্প: রিনার স্যুটকেস" }),
		h("p", {
			className: "small",
			textContent: "প্রতিটি শহরের পাঠ শেষ করলে সেখানকার পর্ব খোলে।",
		}),
		...foldLocked(STORIES.map(storyRow), "পর্ব"),
	);

const grammarRow = ({ title }: IGrammarLesson, level: number) => {
	const done = LevelService.isTaskDone(level, "grammar");
	const pic: TIconName = done ? "check" : "book";
	return h(
		"button",
		{
			type: "button",
			className: `task ${done ? "done" : "soft"}`,
			onclick: () => go(`#grammar-${level + 1}`),
		},
		h("span", { textContent: t`${formatNumber(level + 1)}. ${title}` }),
		icon(pic),
	);
};

/** Everything that can be practised at any time. */
const renderPractice = () => {
	show(
		h(
			"div",
			{ className: "side" },
			h(
				"header",
				{ className: "top" },
				h("h1", { textContent: "অনুশীলন" }),
				stats(),
			),
			h("h2", { textContent: "খেলতে খেলতে শিখুন" }),
			...gameRows(),
			gameButton("🗣️", "জার্মান উচ্চারণ", "বর্ণমালা আর কঠিন ধ্বনি", () => go("#sounds")),
			InsightPage.reviewCard(),
		),
		h(
			"div",
			{ className: "side" },
			chatList(),
			storyList(),
			InsightPage.mockCard(),
			InsightPage.missedCard(),
		),
		h(
			"div",
			{ className: "side" },
			h(
				"section",
				{ className: "list" },
				h("h2", { textContent: "ব্যাকরণ" }),
				h("p", {
					className: "small",
					textContent: "পুরো A1 ব্যাকরণ, যখন খুশি পড়ুন।",
				}),
				...GRAMMAR.map(grammarRow),
			),
		),
	);
	setLayout("columns");
};

export const PracticePage = { renderPractice };
