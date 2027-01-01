import { german, listenButtons } from "../../components/german";
import { progressLine, showReward } from "../../components/progress";
import { t, toTitle } from "../../language/language";
import { say } from "../../lib/player";
import { beginSession, leave, leaveAndStart } from "../../lib/router";
import { show } from "../../lib/screen";
import { withKey } from "../../lib/shortcuts";
import { button, h, statusBox } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { shuffle } from "../../utils/shuffle";
import type { IWord } from "../level/level.interface";
import { PlatformPage } from "../platform/platform.page";
import { TicketService } from "../ticket/ticket.service";
import { STARS } from "./lesson.constant";
import type { ILessonOptions } from "./lesson.interface";
import { LessonService } from "./lesson.service";
import { ReviewService } from "./review.service";

interface ILessonCard {
	word: IWord;
	/** Shown to learn, not asked. */
	isNew: boolean;
}

/** Shows new words first, then asks them together with the due ones until each has been remembered. */
const startLesson = ({ fresh, due, findNext }: ILessonOptions) => {
	const needsPayment = fresh.some((word) => !LessonService.isFree(word));
	if (needsPayment && TicketService.needsTicket()) {
		return;
	}

	const queue: ILessonCard[] = [
		...fresh.map((word) => ({ word, isNew: true })),
		...shuffle([...due, ...fresh]).map((word) => ({ word, isNew: false })),
	];
	let total = queue.length;
	let stars = 0;
	let isAsking = false;
	const board = PlatformPage.wordBoard(
		fresh.length ? "এই পাঠের শব্দ" : "এই ঝালাইয়ের শব্দ",
		[...fresh, ...due],
	);

	const progress = (label: string) =>
		progressLine(label, total - queue.length, total).line;

	const finish = () => {
		const step = fresh.length ? findNext?.() : null; // straight on to the next lesson, or back
		showReward({
			stars: stars + (fresh.length ? STARS.lessonDone : 0),
			title: fresh.length ? "পাঠ শেষ!" : "ঝালাই শেষ!",
			picture: "⭐",
			lines: [
				fresh.length
					? t`আরও ${formatNumber(fresh.length)}টি শব্দ আপনার।`
					: "শব্দগুলো আবার মনে পড়ল।",
			],
			buttons: [
				step
					? button(t`পরেরটি: ${step.label}`, () => leaveAndStart(step.start), {
							className: "main",
							pic: TicketService.isPaid() || step.free ? "play" : "lock",
						})
					: null,
				button("আজ এটুকুই", leave, { className: step ? "soft" : "main" }),
			],
		});
	};

	const showNewWord = (word: IWord) => {
		board.meet(word);
		show(
			progress(t`নতুন শব্দ · ${toTitle(word.topic)}`),
			h("div", { className: "pic", textContent: word.pic }),
			german(word.de),
			h("p", { className: "bn", textContent: word.bn }),
			listenButtons(word.de),
			h("div", { className: "end" }, button("পরের শব্দ", next)),
		);
		say(word.de);
	};

	const answer = (word: IWord, remembered: boolean) => {
		ReviewService.saveAnswer(word, remembered);
		board.mark(word, remembered);
		if (remembered) {
			stars += STARS.remembered;
		} else {
			queue.push({ word, isNew: false }); // try again before the session ends
			total += 1;
		}
		next();
	};

	const askWord = (word: IWord) => {
		if (!isAsking) {
			isAsking = true;
			board.cover();
		}
		const solution = statusBox("list");
		const end = h(
			"div",
			{ className: "end" },
			button("উত্তর দেখুন", () => {
				solution.replaceChildren(german(word.de), listenButtons(word.de));
				end.replaceChildren(
					h(
						"div",
						{ className: "row" },
						withKey(
							button("মনে ছিল না", () => answer(word, false), {
								className: "no",
								pic: "close",
							}),
							"1",
						),
						withKey(
							button("মনে ছিল", () => answer(word, true), {
								className: "yes",
								pic: "check",
							}),
							"2",
						),
					),
				);
				say(word.de);
			}),
		);
		show(
			progress("মনে করুন"),
			h("div", { className: "pic", textContent: word.pic }),
			h("p", { className: "bn", textContent: word.bn }),
			h("p", {
				className: "hint",
				textContent: "জার্মানে কী বলে? মুখে বলুন, তারপর মিলিয়ে নিন।",
			}),
			solution,
			end,
		);
	};

	const next = () => {
		const card = queue.shift();
		if (!card) {
			finish();
		} else if (card.isNew) {
			showNewWord(card.word);
		} else {
			askWord(card.word);
		}
	};

	beginSession();
	PlatformPage.showPlatform(fresh[0]?.level, board.element);
	next();
};

export const LessonPage = { startLesson };
