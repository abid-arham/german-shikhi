import { verdict } from "../../components/german";
import { progressLine, showReward } from "../../components/progress";
import { sign, skylineOnSign } from "../../components/sign";
import { bubble, talkHelp, talkList } from "../../components/talk";
import { t } from "../../language/language";
import { say } from "../../lib/player";
import { show } from "../../lib/screen";
import { withKey } from "../../lib/shortcuts";
import { button, h, showNext, statusBox } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { shuffle } from "../../utils/shuffle";
import type { IRoundResult } from "../exercise/exercise.interface";
import { RoundService } from "../exercise/round.service";
import { STARS } from "../lesson/lesson.constant";
import { LEVELS } from "../level/level.data";
import { LevelResult } from "../level/level.result";
import { LevelService } from "../level/level.service";
import { CHATS } from "./chat.data";
import type { IChatTurn } from "./chat.interface";

const labelOf = (level: number) => t`রিনার সঙ্গে আলাপ: ${CHATS[level].title}`;

const scrollToEnd = () => scrollTo({ top: document.body.scrollHeight });

/** Puts up an empty talk. What it returns adds a turn to it. */
const openTalk = (level: number) => {
	const top = h("div");
	const talk = talkList();
	const task = h("p", { className: "hint" });
	const replies = h("div", { className: "list", tabIndex: -1 });
	const feedback = statusBox();
	const end = h("div", { className: "end" });

	show(top, ...talkHelp(talk), talk, task, replies, feedback, end);

	return (turn: IChatTurn) => {
		const [question, questionMeaning] = turn.rina;
		const [answer, answerMeaning] = turn.reply;
		let isFirstTry = true;

		const accept = () => {
			if (isFirstTry) {
				RoundService.countRight();
			}
			talk.append(
				bubble({
					speaker: "আপনি",
					german: answer,
					bangla: answerMeaning,
					own: true,
					open: true,
				}),
			);
			task.textContent = "";
			replies.replaceChildren();
			feedback.replaceChildren();
			showNext(
				end,
				button(
					RoundService.isLastQuestion() ? "ফল দেখুন" : "পরের কথা",
					RoundService.nextQuestion,
					{ className: "main" },
				),
			);
			say(answer);
		};

		/** A wrong reply says why, and the learner tries again. */
		const refuse = (choice: HTMLButtonElement, why: string) => {
			isFirstTry = false;
			choice.disabled = true;
			choice.className = "wrong";
			feedback.replaceChildren(verdict(false, why));
			replies.focus({ preventScroll: true }); // not one of the others: that would look like a hint
		};

		const options: [german: string, why?: string][] = shuffle([
			[answer],
			...turn.wrong,
		]);
		const choices = options.map(([german, why], index) => {
			const choice = h("button", {
				type: "button",
				className: "soft",
				lang: "de",
				textContent: german,
				onclick: () => {
					if (why) {
						refuse(choice, why);
					} else {
						accept();
					}
					scrollToEnd();
				},
			});
			return withKey(choice, String(index + 1));
		});

		top.replaceChildren(RoundService.roundProgress(labelOf(level)));
		talk.append(
			bubble({
				speaker: "রিনা",
				german: question,
				bangla: questionMeaning,
				own: false,
			}),
		);
		task.textContent = t(turn.task ?? "কী বলবেন?");
		replies.replaceChildren(...choices);
		end.replaceChildren();
		say(question);
		scrollToEnd();
	};
};

const showChatIntro = (level: number, start: () => void) => {
	const { title, intro, turns } = CHATS[level];
	const { town } = LEVELS[level];
	show(
		progressLine(labelOf(level), 0, turns.length).line,
		h(
			"div",
			{ className: "grow list center story" },
			skylineOnSign(town, sign(town, title)),
			h("p", { className: "bn", textContent: intro }),
		),
		h(
			"div",
			{ className: "end" },
			button("শুরু করুন", start, { className: "main", pic: "play" }),
		),
	);
};

const showChatDone = (level: number, result: IRoundResult) => {
	const isFirstTime = LevelService.markDone(level, "chat");
	const { pic, end } = CHATS[level];
	showReward({
		stars: result.right + (isFirstTime ? STARS.lessonDone : 0),
		title: "আলাপ শেষ!",
		picture: pic,
		lines: [
			t`${formatNumber(result.total)}টির মধ্যে ${formatNumber(result.right)}টি প্রথমবারেই ঠিক`,
			end,
		],
		buttons: [LevelResult.okButton()],
	});
};

/** A talk with Rina: she says something, and the learner picks what to reply. */
const startChat = (level: number) => {
	let showTurn: (turn: IChatTurn) => void = () => {};
	RoundService.startRound({
		level,
		free: level === 0,
		questions: CHATS[level].turns,
		showIntro: () =>
			showChatIntro(level, () => {
				showTurn = openTalk(level);
				RoundService.nextQuestion();
			}),
		showQuestion: (turn) => showTurn(turn),
		showResult: (result) => showChatDone(level, result),
	});
};

export const ChatPage = { startChat };
