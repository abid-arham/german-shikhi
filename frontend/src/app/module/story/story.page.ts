import { progressLine, showReward } from "../../components/progress";
import { sign, skyline, skylineOnSign } from "../../components/sign";
import { say } from "../../lib/player";
import { leave, leaveAndStart } from "../../lib/router";
import { show } from "../../lib/screen";
import { isNewLearner, save, state } from "../../lib/store";
import { button, h, icon, setLabel } from "../../utils/dom";
import { toBangla } from "../../utils/format";
import { shuffle } from "../../utils/shuffle";
import type { IRoundResult } from "../exercise/exercise.interface";
import { QuestionPage } from "../exercise/question.page";
import { RoundService } from "../exercise/round.service";
import { STARS } from "../lesson/lesson.constant";
import { LEVELS } from "../level/level.data";
import { LevelResult } from "../level/level.result";
import { LevelService } from "../level/level.service";
import { RINA, STORIES } from "./story.data";
import type { TStoryLine } from "./story.interface";

/** The first episode is open to everyone, before any lesson. `startLearning` is offered at its end. */
const storyTeaser = (startLearning: () => void) =>
	h(
		"section",
		{ className: "card list" },
		h("h2", { textContent: "গল্পে গল্পে জার্মান" }),
		h(
			"p",
			{},
			h("b", { textContent: "রিনার স্যুটকেস। " }),
			"ভুল স্যুটকেস হাতে Frankfurt-এ নেমেছেন রিনা। মালিককে খুঁজতে ঘুরতে হবে ১২টি শহর। প্রতি শহরে একটি পর্ব।",
		),
		button("প্রথম পর্ব শুনুন", () => startStory(0, startLearning), {
			pic: "sound",
		}),
	);

const bubble = ([speaker, text, meaning]: TStoryLine) => {
	const line = h(
		"li",
		{ className: `turn ${speaker === RINA ? "rina" : ""}` },
		h("small", { textContent: speaker }),
		h(
			"button",
			{
				type: "button",
				className: "bubble",
				onclick: () => {
					line.classList.add("open");
					say(text);
				},
			},
			h("span", { lang: "de", textContent: text }),
			icon("sound"),
			h("span", { className: "meaning", textContent: meaning }),
		),
	);
	return line;
};

const meaningSwitch = (talk: HTMLElement) => {
	const label = () => (state.storyBn ? "বাংলা লুকান" : "সব কথার বাংলা দেখান");
	const toggle = button(
		label(),
		() => {
			state.storyBn = !state.storyBn;
			save();
			talk.classList.toggle("both", state.storyBn);
			setLabel(toggle, label());
		},
		{ className: "plain" },
	);
	return toggle;
};

/** The talk: its lines come one by one, spoken. */
const showTalk = (level: number) => {
	const { title, lines, questions } = STORIES[level];
	const label = `গল্প · পর্ব ${toBangla(level + 1)}: ${title}`;
	const talk = h("ol", { className: `talk ${state.storyBn ? "both" : ""}` });
	talk.setAttribute("aria-live", "polite");
	const top = h("div");
	let shown = 0;

	const next = () => {
		if (shown === lines.length) {
			RoundService.nextQuestion();
			return;
		}
		const line = lines[shown];
		shown += 1;
		talk.append(bubble(line));
		top.replaceChildren(progressLine(label, shown, lines.length).line);
		say(line[1]);
		if (shown === lines.length) {
			setLabel(more, `${toBangla(questions.length)}টি প্রশ্নের উত্তর দিন`);
		}
		scrollTo({ top: document.body.scrollHeight });
	};
	const more = button("পরের কথা", next, { className: "main" });

	show(
		top,
		h("p", {
			className: "hint",
			textContent: "কথায় চাপ দিলে আবার শুনবেন, আর বাংলাও দেখবেন।",
		}),
		meaningSwitch(talk),
		talk,
		h("div", { className: "end float" }, more),
	);
	next();
};

const showStoryIntro = (level: number) => {
	const { title, intro, lines } = STORIES[level];
	const { town } = LEVELS[level];
	show(
		progressLine(`গল্প · পর্ব ${toBangla(level + 1)}: ${title}`, 0, lines.length)
			.line,
		h(
			"div",
			{ className: "grow list center story" },
			skylineOnSign(town, sign(town, title)),
			h("p", { className: "bn", textContent: intro }),
		),
		h(
			"div",
			{ className: "end" },
			button("শুরু করুন", () => showTalk(level), {
				className: "main",
				pic: "play",
			}),
		),
	);
};

const showStoryDone = (
	level: number,
	result: IRoundResult,
	startLearning?: () => void,
) => {
	const isFirstTime = LevelService.markDone(level, "story");
	// Someone who came straight from the first page is invited to the first lesson.
	const buttons =
		startLearning && isNewLearner()
			? [
					button("প্রথম ৫টি শব্দ শিখুন", () => leaveAndStart(startLearning), {
						className: "main",
						pic: "play",
					}),
					button("পরে শিখব", leave, { className: "soft" }),
				]
			: [LevelResult.okButton()];
	showReward({
		stars: result.right + (isFirstTime ? STARS.lessonDone : 0),
		title: "পর্ব শেষ!",
		picture: skyline(LevelService.townAfter(level)),
		lines: [LevelResult.scoreText(result), STORIES[level].end],
		buttons,
	});
};

/** An episode: its lines, then a few questions about it. */
const startStory = (level: number, startLearning?: () => void) =>
	RoundService.startRound({
		level,
		free: level === 0,
		questions: shuffle(STORIES[level].questions),
		showIntro: () => showStoryIntro(level),
		showQuestion: QuestionPage.showChoiceQuestion(
			`গল্প: ${STORIES[level].title}`,
		),
		showResult: (result) => showStoryDone(level, result, startLearning),
	});

export const StoryPage = { storyTeaser, startStory };
