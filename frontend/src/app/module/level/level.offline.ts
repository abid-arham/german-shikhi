import { audioName } from "../../utils/audioName";
import { CHATS } from "../chat/chat.data";
import { EXAM } from "../exam/exam.data";
import { GRAMMAR } from "../grammar/grammar.data";
import { STORIES } from "../story/story.data";
import { LEVELS } from "./level.data";
import { LevelService } from "./level.service";

let fetching: number | null = null;

const textsOf = (level: number) => [
	...LevelService.getLevel(level).words.map((word) => word.de),
	...LEVELS[level].sentences.map(([german]) => german),
	...STORIES[level].lines.map(([, german]) => german),
	...(CHATS[level]?.turns ?? []).flatMap(({ rina, reply }) => [
		rina[0],
		reply[0],
	]),
	...GRAMMAR[level].points
		.flatMap((point) => point.ex ?? [])
		.map(([german]) => german),
	...EXAM[level].flatMap((task) =>
		task.listen && task.text ? [task.text] : [],
	),
];

/** Fetches a level's recordings ahead of time, one by one, so its lessons work without internet. */
const keepOffline = async (level: number) => {
	const isPossible =
		navigator.serviceWorker?.controller && !navigator.connection?.saveData;
	if (fetching === level || !isPossible) {
		return;
	}
	fetching = level;
	for (const text of textsOf(level)) {
		if (fetching !== level) {
			return;
		}
		try {
			await fetch(`audio/${audioName(text)}`);
		} catch {
			fetching = null; // offline: try again next visit
			return;
		}
	}
};

export const LevelOffline = { keepOffline };
