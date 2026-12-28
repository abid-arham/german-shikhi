import { choiceButtons } from "../../components/choices";
import { verdict } from "../../components/german";
import { routeBand } from "../../components/routeBand";
import { leavingSign, skylineOnSign } from "../../components/sign";
import config from "../../config";
import { say } from "../../lib/player";
import { goHome } from "../../lib/router";
import { setLayout, show } from "../../lib/screen";
import { isNewLearner } from "../../lib/store";
import { articleOf } from "../../utils/article";
import type { TChild } from "../../utils/dom";
import { button, foldedAnswer, h, icon, statusBox } from "../../utils/dom";
import { toBangla, toTaka } from "../../utils/format";
import { EXAM } from "../exam/exam.data";
import { ExamService } from "../exam/exam.service";
import { JourneyMap } from "../journey/journey.map";
import { JourneyService } from "../journey/journey.service";
import { WORDS } from "../level/level.data";
import type { IWord } from "../level/level.interface";
import { LevelService } from "../level/level.service";
import { getCommonQuestions } from "../plan/plan.data";
import { StoryPage } from "../story/story.page";
import { SubscriptionPage } from "../subscription/subscription.page";
import { TicketService } from "../ticket/ticket.service";
import {
	EXAM_HANDBOOK,
	FEATURES,
	HOW_IT_WORKS,
	LANDING_QUESTIONS,
	LIMITS,
	PROBLEMS,
	SAMPLE_WORDS,
	SOURCES,
} from "./landing.data";

const section = (title: string, className: string, ...children: TChild[]) =>
	h(
		"section",
		{ className: `part ${className}` },
		h("h2", { textContent: title }),
		...children,
	);

/** Terms and their explanations. */
const definitions = (items: [term: string, text: TChild][]) =>
	h(
		"dl",
		{},
		...items.map(([term, text]) =>
			h("div", {}, h("dt", { textContent: term }), h("dd", {}, text)),
		),
	);

const startButton = () =>
	isNewLearner()
		? button("প্রথম ৫টি শব্দ শিখুন", JourneyService.startNextStep, {
				className: "main",
				pic: "play",
			})
		: button("পড়া চালিয়ে যান", goHome, { className: "main", pic: "play" });

const heroPriceNote = () => {
	const price = TicketService.isSelling()
		? "প্রথম পাঠ বিনা মূল্যে।"
		: "এখন বিনা মূল্যে।";
	return `${price} ইনস্টল বা অ্যাকাউন্ট লাগে না।`;
};

const heroSection = () =>
	h(
		"section",
		{ className: "hero" },
		skylineOnSign("Berlin", leavingSign("Berlin", "Dhaka")),
		h(
			"div",
			{},
			h("h1", { textContent: "শূন্য থেকে জার্মান A1, পুরোটাই বাংলায়" }),
			h("p", {
				textContent:
					"প্রতিটি লেভেল জার্মানির একটি শহর। শব্দ, উচ্চারণ, বাক্য আর পরীক্ষার অনুশীলন শেষ করে পরের শহরে যান। শেষ স্টেশন Berlin, সেখানে পুরো মক পরীক্ষা।",
			}),
			startButton(),
			h("p", { className: "small", textContent: heroPriceNote() }),
		),
	);

const wordButton = ({ de, bn, pic }: IWord) =>
	h(
		"button",
		{ type: "button", className: "soft", onclick: () => say(de) },
		h("span", { className: "pic", textContent: pic }),
		h("b", { className: articleOf(de), lang: "de", textContent: de }),
		h("span", { textContent: bn }),
	);

const wordsToTry = () =>
	h(
		"div",
		{ className: "card list" },
		h("h3", { textContent: "চাপ দিয়ে শুনুন" }),
		h(
			"div",
			{ className: "tries" },
			...WORDS.filter(({ de }) => SAMPLE_WORDS.includes(de)).map(wordButton),
		),
		h("p", {
			textContent:
				"জার্মানে প্রতিটি জিনিসের আগে der, die বা das বসে। এখানে der নীল, die লাল আর das সবুজ, যেন চোখে দেখেই মনে থাকে।",
		}),
	);

/** One question from the first town, answered on the spot. It isn't saved. */
const questionToTry = () => {
	const question = EXAM[0][0].questions[1]; // Woher kommen Sie?
	if (ExamService.isGap(question)) {
		return null;
	}
	const [prompt, choices] = question;
	const feedback = statusBox();
	const buttons = choiceButtons({
		options: choices,
		labelOf: (choice) => choice,
		isRight: (choice) => choice === ExamService.solutionOf(question),
		onPick: (_choice, right) =>
			feedback.replaceChildren(
				verdict(
					right,
					right ? "ঠিক!" : "হয়নি। সবুজটি ঠিক।",
					h("p", {
						textContent:
							"প্রশ্ন ছিল: আপনি কোথা থেকে এসেছেন? উত্তর: আমি বাংলাদেশ থেকে এসেছি।",
					}),
				),
			),
	});
	return h(
		"div",
		{ className: "card list" },
		h("h3", { textContent: "কোর্সের একটি প্রশ্ন" }),
		h("p", { className: "prompt", textContent: prompt }),
		h("div", { className: "list" }, ...buttons),
		feedback,
	);
};

const trySection = () =>
	section(
		"এখনই চেষ্টা করুন",
		"try",
		wordsToTry(),
		questionToTry(),
		StoryPage.storyTeaser(JourneyService.startNextStep),
	);

const featureSection = () =>
	section(
		"কোর্সে যা আছে",
		"has",
		h(
			"ul",
			{},
			...FEATURES.map(({ icon: pic, title, text }) =>
				h(
					"li",
					{},
					icon(pic),
					h(
						"div",
						{},
						h("h3", { textContent: title }),
						h("p", { textContent: text }),
					),
				),
			),
		),
	);

const howSection = () =>
	h(
		"section",
		{ className: "part how" },
		h(
			"div",
			{},
			h("h2", { textContent: "যেভাবে এগোবেন" }),
			h(
				"ol",
				{ className: "steps" },
				...HOW_IT_WORKS.map(([title, text]) =>
					h(
						"li",
						{},
						h("h3", { textContent: title }),
						h("p", { textContent: text }),
					),
				),
			),
		),
		JourneyMap.routeMap(),
	);

const priceNote = () => {
	if (!TicketService.isSelling()) {
		return "পেমেন্ট এখনো চালু হয়নি। চালু না হওয়া পর্যন্ত পুরো কোর্স বিনা মূল্যে, কার্ড বা ফোন নম্বর কিছুই লাগে না।";
	}
	return TicketService.canPayWith("bkash")
		? `অন্য নম্বর হলে বা দিনে দিনে দিতে না চাইলে bKash-এ ${toTaka(config.ticket_price)}, ${toBangla(config.ticket_days)} দিনের জন্য।`
		: null;
};

const priceSection = (goToSignUp: () => void) => {
	const action = SubscriptionPage.isOffered()
		? button("সাবস্ক্রাইব করুন", goToSignUp, { className: "main" })
		: startButton();
	const note = priceNote();
	return section(
		"একটি সাবস্ক্রিপশন, পুরো কোর্স",
		"cost",
		note ? h("p", { className: "note", textContent: note }) : null,
		SubscriptionPage.priceCard(action),
		h("a", { href: "#plan", textContent: "প্ল্যানের বিস্তারিত" }),
	);
};

const sourceSection = () =>
	section(
		"কোন তথ্য কোথা থেকে",
		"from",
		definitions([
			[
				"পরীক্ষার কাঠামো",
				h(
					"span",
					{},
					"Goethe-Institut-এর প্রকাশিত ",
					h("a", {
						href: EXAM_HANDBOOK,
						target: "_blank",
						rel: "noopener",
						textContent: "A1 পরীক্ষার হ্যান্ডবুক",
					}),
					" ধরে সাজানো।",
				),
			],
			...SOURCES,
		]),
	);

const limitSection = () =>
	section(
		"যা আমরা করি না",
		"not",
		h(
			"ul",
			{},
			...LIMITS.map((text) =>
				h("li", {}, icon("close"), h("span", { textContent: text })),
			),
		),
	);

const questionSection = () =>
	section(
		"সাধারণ প্রশ্ন",
		"faq",
		h(
			"div",
			{ className: "list" },
			...[...LANDING_QUESTIONS, ...getCommonQuestions()].map(
				([question, answer]) => foldedAnswer(question, answer),
			),
		),
	);

const header = (links: [label: string, target: HTMLElement][]) =>
	h(
		"header",
		{ className: "top" },
		h("span", { className: "title", textContent: "জার্মান শিখি" }),
		h(
			"div",
			{ className: "jump" },
			...links.map(([label, target]) =>
				button(label, () => target.scrollIntoView(), { className: "plain" }),
			),
		),
	);

/** What the course is, for whom and at what price. The first page for everyone. */
const renderLanding = () => {
	const isOffered = SubscriptionPage.isOffered();
	const signUp = isOffered ? SubscriptionPage.signUpCard() : null;
	const goToSignUp = () => {
		signUp?.scrollIntoView({ block: "center" });
		signUp?.querySelector("input")?.focus({ preventScroll: true });
	};

	const features = featureSection();
	const how = howSection();
	const price = priceSection(goToSignUp);
	const questions = questionSection();
	show(
		SubscriptionPage.priceStrip(),
		header([
			["কোর্সে কী আছে", features],
			["কীভাবে চলে", how],
			["খরচ", price],
			["প্রশ্ন", questions],
		]),
		heroSection(),
		...routeBand(LevelService.getRoute()),
		signUp,
		trySection(),
		section("একা জার্মান শেখা যেখানে আটকে যায়", "why", definitions(PROBLEMS)),
		features,
		how,
		price,
		sourceSection(),
		limitSection(),
		questions,
		h(
			"section",
			{ className: "today last" },
			h("h2", {
				textContent: "Frankfurt থেকে Berlin। শুরু হোক ৫টি শব্দ দিয়ে।",
			}),
			startButton(),
		),
		h("footer", { className: "small" }, config.footer),
		signUp ? SubscriptionPage.stickyOffer(signUp, goToSignUp) : null,
	);
	setLayout("landing");
};

export const LandingPage = { renderLanding };
