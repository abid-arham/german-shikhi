import { choiceButtons } from "../../components/choices";
import { verdict } from "../../components/german";
import { routeBand } from "../../components/routeBand";
import { leavingSign, skylineOnSign } from "../../components/sign";
import config from "../../config";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { goHome } from "../../lib/router";
import { setLayout, show } from "../../lib/screen";
import { isNewLearner } from "../../lib/store";
import { articleOf } from "../../utils/article";
import type { TChild } from "../../utils/dom";
import { button, foldedAnswer, h, icon, statusBox } from "../../utils/dom";
import { EXAM } from "../exam/exam.data";
import { ExamService } from "../exam/exam.service";
import { JourneyMap } from "../journey/journey.map";
import { JourneyService } from "../journey/journey.service";
import { WORDS } from "../level/level.data";
import type { IWord } from "../level/level.interface";
import { LevelService } from "../level/level.service";
import { getCommonQuestions } from "../plan/plan.data";
import { StoryPage } from "../story/story.page";
import type { ISignUp } from "../subscription/subscription.interface";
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
		? "পুরো কোর্স আপনার জন্য খোলা।"
		: "এখন বিনা মূল্যে।";
	return t`${price} ইনস্টল বা অ্যাকাউন্ট লাগে না।`;
};

/** What the page first asks for: a number while the course is sold, otherwise the first lesson. */
const heroActions = (signUp: ISignUp | null) => {
	if (!signUp) {
		return [
			startButton(),
			h("p", { className: "small", textContent: heroPriceNote() }),
			communityBox(),
		];
	}
	return [
		h(
			"div",
			{ className: "offer" },
			button("নম্বর দিয়ে শুরু করুন", () => signUp.open(false), {
				className: "main",
			}),
			h("p", {
				className: "small",
				textContent: "ইনস্টল লাগে না, ফোনের ব্রাউজারেই চলে।",
			}),
		),
		h(
			"p",
			{},
			"আগে থেকেই সদস্য? ",
			button("লগইন করুন", () => signUp.open(true), { className: "link" }),
		),
		communityBox(),
		isNewLearner()
			? button("প্রথম ৫টি শব্দ বিনা মূল্যে শিখুন", JourneyService.startNextStep, {
					className: "soft",
					pic: "play",
				})
			: button("পড়া চালিয়ে যান", goHome, { className: "soft", pic: "play" }),
	];
};

const communityText = (title: string, text: string) => [
	icon("whatsapp"),
	h(
		"span",
		{},
		h("b", { textContent: title }),
		h("small", { textContent: text }),
	),
];

/** The learners' WhatsApp group, or that it comes later while there's no link yet. */
const communityBox = () =>
	config.whatsapp_url
		? h(
				"a",
				{
					className: "community",
					href: config.whatsapp_url,
					target: "_blank",
					rel: "noopener",
				},
				...communityText(
					"আমাদের হোয়াটসঅ্যাপ গ্রুপে যোগ দিন",
					"সবাই মিলে জার্মান শিখি, প্রশ্ন করি, অনুশীলন করি",
				),
			)
		: h(
				"div",
				{ className: "community" },
				...communityText("হোয়াটসঅ্যাপ গ্রুপ পরে আসছে", "গ্রুপের লিংক এখানেই দেওয়া হবে"),
			);

const heroSection = (signUp: ISignUp | null) =>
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
			...heroActions(signUp),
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

const priceSection = (signUp: ISignUp | null) => {
	const action = signUp
		? button("সাবস্ক্রাইব করুন", () => signUp.open(false), {
				className: "main",
			})
		: startButton();
	return section(
		"একটি সাবস্ক্রিপশন, পুরো কোর্স",
		"cost",
		TicketService.isSelling()
			? null
			: h("p", {
					className: "note",
					textContent:
						"পেমেন্ট এখনো চালু হয়নি। চালু না হওয়া পর্যন্ত পুরো কোর্স বিনা মূল্যে, কার্ড বা ফোন নম্বর কিছুই লাগে না।",
				}),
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
	const signUp = SubscriptionPage.isOffered()
		? SubscriptionPage.signUpCard()
		: null;
	const hero = heroSection(signUp);
	const firstButton = hero.querySelector("button");

	const features = featureSection();
	const how = howSection();
	const price = priceSection(signUp);
	const questions = questionSection();
	show(
		SubscriptionPage.priceStrip(),
		header([
			["কোর্সে কী আছে", features],
			["কীভাবে চলে", how],
			["খরচ", price],
			["প্রশ্নোত্তর", questions],
		]),
		hero,
		...routeBand(LevelService.getRoute()),
		trySection(),
		section("একা জার্মান শেখা যেখানে আটকে যায়", "why", definitions(PROBLEMS)),
		features,
		how,
		price,
		signUp?.card,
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
		signUp && firstButton
			? SubscriptionPage.stickyOffer(firstButton, signUp)
			: null,
	);
	setLayout("landing");
};

export const LandingPage = { renderLanding };
