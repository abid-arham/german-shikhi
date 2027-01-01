import { german, sayRow } from "../../components/german";
import { progressLine } from "../../components/progress";
import { t } from "../../language/language";
import { beginSession, leave } from "../../lib/router";
import { setProgress, show } from "../../lib/screen";
import type { TSession } from "../../lib/session";
import { cleanUp, isSessionOpen, onLeave } from "../../lib/session";
import { withKey } from "../../lib/shortcuts";
import { state } from "../../lib/store";
import type { TArticle } from "../../utils/article";
import { articleOf } from "../../utils/article";
import { button, h, statusBox } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { shuffle } from "../../utils/shuffle";
import { ExerciseService } from "../exercise/exercise.service";
import { WORDS } from "../level/level.data";
import type { IWord } from "../level/level.interface";
import { PlatformPage } from "../platform/platform.page";
import { TicketService } from "../ticket/ticket.service";
import { GAMES } from "./game.data";
import { GameResult } from "./game.result";
import { GameService } from "./game.service";

const ARTICLES: TArticle[] = ["der", "die", "das"];
const SECONDS = 60;
const FEWEST_NOUNS = 20;
const COMMON_LEVELS = 5;

/** The learner's own nouns, or common ones while there are too few. */
const getDeck = () => {
	const learned = GameService.getNouns(
		WORDS.filter((word) => state.cards[word.de]),
	);
	return learned.length >= FEWEST_NOUNS
		? learned
		: GameService.getNouns(WORDS.filter((word) => word.level < COMMON_LEVELS));
};

const missedWords = (words: Set<IWord>) =>
	words.size
		? h(
				"div",
				{ className: "card", style: "padding: 0" },
				...[...words].map((word) => sayRow(word.de, word.bn, word.pic)),
			)
		: null;

const answerHint = (word: IWord, right: boolean) => {
	const tip = GameService.articleTip(word.de);
	if (right) {
		return "ঠিক!";
	}
	return tip
		? t`-${tip.ending} থাকলে সব সময় ${tip.article}`
		: t`হয়নি: ${word.de}`;
};

const runArticles = (session: TSession, isTimed: boolean) => {
	const nouns = getDeck();
	const missed = new Set<IWord>();
	const until = Date.now() + SECONDS * 1000;
	const goal = isTimed ? SECONDS : ExerciseService.ROUND_SIZE;
	let deck: IWord[] = [];
	let right = 0;
	let asked = 0;
	let hasEnded = false;

	const isRunning = () => !hasEnded && isSessionOpen(session);

	// Changed in place, so the way out can always be tapped.
	const { line, bar, count, caption } = progressLine(
		GAMES.articles.label,
		0,
		goal,
	);
	const card = h("div", { className: "list grow center" });
	const feedback = statusBox();
	const choices = h("div", { className: "row" });

	const finish = () => {
		if (!isRunning()) {
			return;
		}
		hasEnded = true;
		cleanUp();
		GameResult.showGameOver("articles", {
			right,
			total: isTimed ? undefined : goal,
			counts: isTimed, // without the clock, this game keeps no best score
			restart: showArticles,
			extra: missedWords(missed),
		});
	};

	const updateProgress = () => {
		const left = Math.max(0, Math.ceil((until - Date.now()) / 1000));
		bar.value = isTimed ? left : asked;
		setProgress(isTimed ? 1 - left / goal : asked / goal);
		count.textContent = isTimed
			? `⏱️ ${formatNumber(left)}`
			: `${formatNumber(asked)}/${formatNumber(goal)}`;
		caption.textContent = t`${formatNumber(right)}টি ঠিক`;
		if (isTimed && !left) {
			finish();
		}
	};

	const answer = (word: IWord, picked: TArticle, noun: HTMLElement) => {
		const article = articleOf(word.de);
		const isRight = picked === article;
		if (isRight) {
			right += 1;
		} else {
			missed.add(word);
		}
		for (const choice of choices.querySelectorAll("button")) {
			choice.disabled = true;
			choice.style.opacity = choice.textContent === article ? "1" : "0.25";
		}
		noun.textContent = word.de;
		noun.className = `de ${article}`;
		feedback.replaceChildren(
			h("p", { className: "hint", textContent: answerHint(word, isRight) }),
		);
		setTimeout(next, isRight ? 350 : 1500);
	};

	const next = () => {
		if (!isRunning()) {
			return;
		}
		if (!isTimed && asked === goal) {
			finish();
			return;
		}
		if (!deck.length) {
			deck = shuffle(nouns);
		}
		const word = deck.pop();
		if (!word) {
			return;
		}
		asked += 1;
		updateProgress();
		if (!isRunning()) {
			return;
		}
		const noun = german(word.de.slice("der ".length));
		card.replaceChildren(
			h("div", { className: "pic", textContent: word.pic }),
			noun,
			h("p", { className: "bn", textContent: word.bn }),
		);
		feedback.replaceChildren(
			h("p", { className: "hint", textContent: "কোনটি বসবে?" }),
		);
		choices.replaceChildren(
			...ARTICLES.map((article, index) =>
				withKey(
					h("button", {
						type: "button",
						className: `art-${article}`,
						lang: "de",
						textContent: article,
						onclick: () => answer(word, article, noun),
					}),
					String(index + 1),
				),
			),
		);
	};

	if (isTimed) {
		const clock = setInterval(updateProgress, 1000);
		onLeave(() => clearInterval(clock));
	}
	show(line, card, feedback, h("div", { className: "end" }, choices));
	next();
};

const endingTip = (ending: string, article: TArticle, example: string) =>
	h(
		"li",
		{},
		h("b", { lang: "de", textContent: `-${ending}` }),
		" → ",
		h("b", { className: article, lang: "de", textContent: article }),
		" ",
		h("span", { lang: "de", textContent: example }),
	);

const bestScore = () =>
	PlatformPage.card(
		"৬০ সেকেন্ডে আপনার সেরা",
		h("p", {
			className: "pic",
			textContent: formatNumber(state.best?.articles ?? 0),
		}),
		h("p", {
			className: "small",
			textContent: "কিবোর্ডে 1, 2, 3 চেপে আরও দ্রুত খেলা যায়।",
		}),
	);

/** der, die or das? As many as you can in a minute, or fifteen without a clock. */
const showArticles = () => {
	if (TicketService.needsTicket()) {
		return;
	}
	const session = beginSession();
	PlatformPage.showPlatform(undefined, bestScore());
	const { icon, label } = GAMES.articles;
	show(
		h(
			"header",
			{ className: "top" },
			button("অনুশীলন", leave, { className: "plain", pic: "back" }),
		),
		h("div", { className: "pic", textContent: icon }),
		h("h1", { className: "center", textContent: label }),
		h("p", { className: "bn", textContent: "৬০ সেকেন্ড। যতগুলো পারেন।" }),
		h(
			"section",
			{ className: "card list" },
			h("h2", { textContent: "শেষটা দেখেই বোঝা যায়" }),
			h(
				"ul",
				{ className: "list" },
				endingTip("ung", "die", "die Wohnung"),
				endingTip("ion", "die", "die Information"),
				endingTip("chen", "das", "das Mädchen"),
				endingTip("tag", "der", "der Montag"),
			),
		),
		h(
			"div",
			{ className: "end" },
			button("ঘড়ি চালু করুন", () => runArticles(session, true), {
				className: "main",
				pic: "play",
			}),
			button(
				t`ঘড়ি ছাড়া ${formatNumber(ExerciseService.ROUND_SIZE)}টি`,
				() => runArticles(session, false),
				{ className: "soft" },
			),
		),
	);
};

export const ArticlePage = { startArticles: showArticles };
