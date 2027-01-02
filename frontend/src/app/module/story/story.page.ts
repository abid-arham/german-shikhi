import { progressLine, showReward } from "../../components/progress";
import { sign, skyline, skylineOnSign } from "../../components/sign";
import { bubble, talkHelp, talkList } from "../../components/talk";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { leave, leaveAndStart } from "../../lib/router";
import { show } from "../../lib/screen";
import { isNewLearner } from "../../lib/store";
import { button, h, setLabel } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { shuffle } from "../../utils/shuffle";
import type { IRoundResult } from "../exercise/exercise.interface";
import { QuestionPage } from "../exercise/question.page";
import { RoundService } from "../exercise/round.service";
import { STARS } from "../lesson/lesson.constant";
import { LEVELS } from "../level/level.data";
import { LevelResult } from "../level/level.result";
import { LevelService } from "../level/level.service";
import { TicketService } from "../ticket/ticket.service";
import { RINA, STORIES } from "./story.data";

/** The first episode, before any lesson. `startLearning` is offered at its end. */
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
			pic: TicketService.isPaid() ? "sound" : "lock",
		}),
	);

/** The talk: its lines come one by one, spoken. */
const showTalk = (level: number) => {
	const { title, lines, questions } = STORIES[level];
	const label = t`গল্প · পর্ব ${formatNumber(level + 1)}: ${title}`;
	const talk = talkList();
	const top = h("div");
	let shown = 0;

	const next = () => {
		if (shown === lines.length) {
			RoundService.nextQuestion();
			return;
		}
		const [speaker, german, bangla] = lines[shown];
		shown += 1;
		talk.append(bubble({ speaker, german, bangla, own: speaker === RINA }));
		top.replaceChildren(progressLine(label, shown, lines.length).line);
		say(german);
		if (shown === lines.length) {
			setLabel(more, t`${formatNumber(questions.length)}টি প্রশ্নের উত্তর দিন`);
		}
		scrollTo({ top: document.body.scrollHeight });
	};
	const more = button("পরের কথা", next, { className: "main" });

	show(
		top,
		...talkHelp(talk),
		talk,
		h("div", { className: "end float" }, more),
	);
	next();
};

const showStoryIntro = (level: number) => {
	const { title, intro, lines } = STORIES[level];
	const { town } = LEVELS[level];
	show(
		progressLine(
			t`গল্প · পর্ব ${formatNumber(level + 1)}: ${title}`,
			0,
			lines.length,
		).line,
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
		questions: shuffle(STORIES[level].questions),
		showIntro: () => showStoryIntro(level),
		showQuestion: QuestionPage.showChoiceQuestion(
			t`গল্প: ${STORIES[level].title}`,
		),
		showResult: (result) => showStoryDone(level, result, startLearning),
	});

export const StoryPage = { storyTeaser, startStory };
