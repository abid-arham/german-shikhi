import { chatTexts } from "./english/chat.data";
import { examTexts } from "./english/exam.data";
import { grammarTexts } from "./english/grammar.data";
import { levelTexts } from "./english/level.data";
import { pageTexts } from "./english/page.data";
import { storyTexts } from "./english/story.data";
import type { TTexts } from "./language.interface";

/** Everything in English. Only loaded by those who chose English. */
export const ENGLISH: TTexts = {
	...levelTexts,
	...storyTexts,
	...chatTexts,
	...grammarTexts,
	...examTexts,
	...pageTexts,
};
