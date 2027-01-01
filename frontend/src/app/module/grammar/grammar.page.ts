import { sayRow } from "../../components/german";
import { stats } from "../../components/progress";
import { t, toTitle } from "../../language/language";
import { go, replaceWith } from "../../lib/router";
import { show } from "../../lib/screen";
import { articleOf } from "../../utils/article";
import { button, h } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { shuffle } from "../../utils/shuffle";
import type { IRoundResult } from "../exercise/exercise.interface";
import { QuestionPage } from "../exercise/question.page";
import { RoundService } from "../exercise/round.service";
import { LEVELS } from "../level/level.data";
import { LevelResult } from "../level/level.result";
import { LevelService } from "../level/level.service";
import { GRAMMAR } from "./grammar.data";
import type { IGrammarPoint } from "./grammar.interface";

const cell = (tag: "th" | "td", text: string) => {
	const element = h(tag, {
		textContent: tag === "th" ? toTitle(text) : text,
		className: articleOf(text),
	});
	// keeps "er / sie" on one line
	element.textContent = element.textContent.replaceAll(" / ", "\u00a0/\u00a0");
	return element;
};

const grammarTable = ([head, ...rows]: string[][]) =>
	h(
		"div",
		{ className: "scroll", tabIndex: 0 },
		h(
			"table",
			{},
			h("thead", {}, h("tr", {}, ...head.map((text) => cell("th", text)))),
			h(
				"tbody",
				{},
				...rows.map((row) =>
					h("tr", {}, ...row.map((text) => cell("td", text))),
				),
			),
		),
	);

const grammarPoint = ({ h: heading, p: text, table, ex }: IGrammarPoint) =>
	h(
		"section",
		{ className: "card point" },
		h("h2", { textContent: heading }),
		h("p", { textContent: text }),
		table ? grammarTable(table) : null,
		ex
			? h(
					"div",
					{ className: "examples" },
					...ex.map(([german, bangla]) => sayRow(german, bangla)),
				)
			: null,
	);

const showQuizDone = (level: number, result: IRoundResult) => {
	const isInLevel = LevelService.getLevel(level).open;
	LevelResult.showTaskDone(
		level,
		"grammar",
		result,
		button(
			isInLevel ? t`${LEVELS[level].town}-এ ফিরুন` : "ঠিক আছে",
			() => replaceWith(isInLevel ? `#level-${level + 1}` : "#practice"),
			{ className: "main" },
		),
	);
};

const startQuiz = (level: number) =>
	RoundService.startRound({
		level,
		questions: shuffle(GRAMMAR[level].quiz),
		showQuestion: QuestionPage.showChoiceQuestion(
			t`ব্যাকরণ: ${GRAMMAR[level].title}`,
		),
		showResult: (result) => showQuizDone(level, result),
	});

/** A level's grammar, to read at any time. */
const renderGrammar = (number: string) => {
	const level = Number(number) - 1;
	if (!GRAMMAR[level]) {
		return false;
	}
	const { title, points, quiz } = GRAMMAR[level];
	const isInLevel = LevelService.getLevel(level).open;
	show(
		h(
			"header",
			{ className: "top" },
			button(
				isInLevel ? LEVELS[level].town : "অনুশীলন",
				() => go(isInLevel ? `#level-${level + 1}` : "#practice"),
				{ className: "plain", pic: "back" },
			),
			stats(),
		),
		h(
			"div",
			{},
			h("p", {
				className: "small",
				textContent: t`ব্যাকরণ ${formatNumber(level + 1)}`,
			}),
			h("h1", { textContent: title }),
		),
		...points.map(grammarPoint),
		button(
			t`${formatNumber(quiz.length)}টি প্রশ্নে যাচাই করুন`,
			() => startQuiz(level),
			{
				className: "main",
				pic: "play",
			},
		),
	);
	return true;
};

export const GrammarPage = { renderGrammar };
