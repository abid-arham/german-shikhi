import { go } from "../../lib/router";
import { ExamPage } from "../exam/exam.page";
import { BuildingPage } from "../exercise/building.page";
import { ChoicePage } from "../exercise/choice.page";
import { SpeakingPage } from "../exercise/speaking.page";
import { TypingPage } from "../exercise/typing.page";
import { StoryPage } from "../story/story.page";
import type { TTaskId } from "./level.interface";

const starters: Record<TTaskId, (level: number) => void> = {
	story: (level) => StoryPage.startStory(level),
	say: SpeakingPage.startSpeaking,
	listen: ChoicePage.startListening,
	type: TypingPage.startTyping,
	grammar: (level) => go(`#grammar-${level + 1}`),
	build: BuildingPage.startBuilding,
	exam: ExamPage.startExamPractice,
	test: ChoicePage.startLevelTest,
};

const startTask = (level: number, task: TTaskId) => starters[task](level);

export const LevelTask = { startTask };
