import { t } from "../../language/language";
import type { TIconName } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { GAMES } from "../game/game.data";
import { GRAMMAR } from "../grammar/grammar.data";
import { REVIEW_GAPS } from "../lesson/lesson.constant";
import { LEVELS, WORDS } from "../level/level.data";
import { LevelService } from "../level/level.service";
import { PAPERS } from "../mock/mock.data";
import { MockService } from "../mock/mock.service";
import { STORIES } from "../story/story.data";

interface IFeature {
	icon: TIconName;
	title: string;
	text: string;
}

// Counts come from the course itself, so they stay true when it changes.
const LESSONS = LEVELS.reduce((sum, level) => sum + level.lessons.length, 0);

/** Words to try on the first page. */
export const SAMPLE_WORDS = ["der Apfel", "die Milch", "das Brot"];

/** What holds back someone who learns alone, and what the course does about it. */
export const PROBLEMS: [problem: string, answer: string][] = [
	[
		"“আজ কী পড়ব?”",
		"অ্যাপ খুললেই একটি বোতামে আজকের পাঠ। শেষ হলে পরেরটি খোলে, খুঁজতে হয় না।",
	],
	[
		"“কাল শিখেছি, আজ ভুলে গেছি।”",
		t`শেখা শব্দ ${REVIEW_GAPS.map(formatNumber).join(", ")} দিন পর আবার সামনে আসে। ভুল হলে আগেই ফিরে আসে।`,
	],
	[
		"“পরীক্ষায় আসলে কী আসে?”",
		"প্রতিটি শহরে পরীক্ষার ধাঁচের প্রশ্ন থাকে: ছোট বিজ্ঞাপন, সাইনবোর্ড, ফোনের মেসেজ, ফর্ম।",
	],
	["“ব্যাখ্যা তো সব ইংরেজিতে।”", "এখানে সব ব্যাখ্যা সহজ বাংলায়। ইংরেজি না জানলেও চলবে।"],
];

export const FEATURES: IFeature[] = [
	{
		icon: "book",
		title: t`${formatNumber(WORDS.length)}টি শব্দ, ${formatNumber(LESSONS)}টি ছোট পাঠ`,
		text: "ছবি, অর্থ আর উচ্চারণসহ। এক পাঠে মাত্র ৫টি শব্দ।",
	},
	{
		icon: "sound",
		title: t`${formatNumber(STORIES.length)} পর্বের গল্প`,
		text: "রিনার সঙ্গে শহরে শহরে ঘুরে শুনুন মানুষ কীভাবে কথা বলে।",
	},
	{
		icon: "table",
		title: t`${formatNumber(GRAMMAR.length)}টি ব্যাকরণ পাঠ`,
		text: "A1-এর ব্যাকরণ, ছক আর উদাহরণ দিয়ে বোঝানো।",
	},
	{
		icon: "mic",
		title: "বলে দেখুন",
		text: "নিজের কণ্ঠ রেকর্ড করে মিলিয়ে নিন। রেকর্ডিং ফোনের বাইরে যায় না।",
	},
	{
		icon: "hall",
		title: t`উচ্চারণের গাইড আর ${formatNumber(Object.keys(GAMES).length)}টি গেম`,
		text: "বর্ণ, সংখ্যা আর der, die, das-এর অনুশীলন।",
	},
	{
		icon: "train",
		title: t`${formatNumber(PAPERS.length)}টি পুরো মক পরীক্ষা`,
		text: t`শোনা, পড়া, লেখা, বলা। আসল পরীক্ষার মতো সময় ধরে, পাস ${formatNumber(MockService.PASS_POINTS)} নম্বরে।`,
	},
	{
		icon: "calendar",
		title: "পরীক্ষার দিন গোনা",
		text: "তারিখ দিন, দিনে কয়টি পাঠ করতে হবে অ্যাপ বলে দেবে।",
	},
	{
		icon: "phone",
		title: "ইন্টারনেট ছাড়াও",
		text: "একবার খোলা শহর পরে ইন্টারনেট ছাড়াও পড়া যায়।",
	},
];

export const HOW_IT_WORKS: [title: string, text: string][] = [
	["শব্দ শিখুন", "Frankfurt থেকে শুরু। শুনুন, মনে করুন, মিলিয়ে নিন।"],
	["অনুশীলন করুন", "শুনে বাছুন, লিখে দেখুন, ব্যাকরণ শিখুন, বাক্য সাজান।"],
	[
		"শহরের পরীক্ষা দিন",
		t`${formatNumber(LevelService.PASS_SHARE * 100)}% ঠিক হলে পরের শহর খুলবে। না হলে আবার দেওয়া যায়।`,
	],
	[
		"Berlin-এ পৌঁছান",
		t`${formatNumber(LEVELS.length)}টি শহর পেরিয়ে পুরো মক পরীক্ষা।`,
	],
];

/** The Goethe-Institut's own handbook of the A1 exam. */
export const EXAM_HANDBOOK =
	"https://goethe.de/pro/relaunch/prf/et/Pruefungsziele_Testbeschreibung_A1_SD1.pdf";

/** Where the other content comes from. The exam's structure has a link, so the page adds it. */
export const SOURCES: [what: string, where: string][] = [
	[
		"শব্দ আর প্রশ্ন",
		"হ্যান্ডবুকের বিষয়গুলো ধরে আমাদের নিজেদের লেখা। আসল পরীক্ষার প্রশ্ন নয়।",
	],
	["কণ্ঠ", "কম্পিউটারে তৈরি, কোনো শিক্ষকের রেকর্ডিং নয়।"],
	["আপনার অগ্রগতি", "এই ফোনেই থাকে, কোথাও পাঠানো হয় না।"],
];

export const LIMITS = [
	"পাসের নিশ্চয়তা দিই না। মক পরীক্ষায় বুঝবেন কতটা তৈরি।",
	"শিক্ষকের মতো আপনার বলা আর লেখা শুধরে দিই না।",
	"সার্টিফিকেট দিই না। সেটি পরীক্ষা দিয়ে নিতে হয়।",
	"আমরা Goethe-Institut-এর অংশ নই।",
];

export const LANDING_QUESTIONS: [question: string, answer: string][] = [
	[
		"কোর্সটি কার জন্য?",
		"যাঁরা বাংলা জানেন, জার্মান একেবারে শূন্য থেকে শিখতে চান বা Goethe A1 পরীক্ষা দেবেন।",
	],
	["কিছু ইনস্টল করতে হবে?", "না, ব্রাউজারেই চলে। চাইলে ফোনের হোম স্ক্রিনে রাখতে পারেন।"],
];
