import { germanInput, umlautKeys } from "../../components/answerInput";
import { passage } from "../../components/german";
import { t } from "../../language/language";
import { hush, say } from "../../lib/player";
import { go } from "../../lib/router";
import { refreshSurroundings, show } from "../../lib/screen";
import { onLeave } from "../../lib/session";
import { save } from "../../lib/store";
import { button, h, icon, setLabel } from "../../utils/dom";
import { formatNumber, toClock } from "../../utils/format";
import type { TExamAnswer, TExamQuestion } from "../exam/exam.interface";
import { ExamService } from "../exam/exam.service";
import { PlatformPage } from "../platform/platform.page";
import type {
	IKeyedQuestion,
	IMockSitting,
	IMockTask,
	TMockPaper,
} from "./mock.interface";
import { MockService } from "./mock.service";

const MESSAGE_WORDS = 30;

const keepAnswer = (
	sitting: IMockSitting,
	key: string,
	answer: TExamAnswer,
) => {
	sitting.given[key] = answer;
	save();
	refreshSurroundings();
};

const gapInput = (sitting: IMockSitting, key: string, prompt: string) => {
	const input = germanInput(prompt);
	const keep = () => keepAnswer(sitting, key, input.value);
	input.value = String(sitting.given[key] ?? "");
	input.oninput = keep;
	const keys = umlautKeys(input);
	keys.addEventListener("click", keep);
	return [input, keys];
};

const choiceInput = (sitting: IMockSitting, key: string, choices: string[]) => {
	const draw = () => {
		buttons.forEach((choice, index) => {
			const isPicked = sitting.given[key] === index;
			choice.className = isPicked ? "picked" : "soft";
			choice.ariaPressed = String(isPicked);
		});
	};
	const buttons = choices.map((textContent, index) =>
		h("button", {
			type: "button",
			textContent,
			lang: "de",
			onclick: () => {
				keepAnswer(sitting, key, index);
				draw();
			},
		}),
	);
	draw();
	return buttons;
};

const examQuestion = (
	sitting: IMockSitting,
	{ question, key }: IKeyedQuestion<TExamQuestion>,
	number: number,
) =>
	h(
		"div",
		{ className: "list" },
		h("p", {
			className: "prompt",
			textContent: t`${formatNumber(number)}. ${question[0]}`,
		}),
		...(ExamService.isGap(question)
			? gapInput(sitting, key, question[0])
			: choiceInput(sitting, key, question[1])),
	);

/** The message to write, with a word count. */
const messageInput = (sitting: IMockSitting, key: string) => {
	const count = h("p", { className: "small" });
	const box = h("textarea", {
		rows: 7,
		lang: "de",
		spellcheck: false,
		value: String(sitting.given[key] ?? ""),
	});
	box.setAttribute("aria-label", t("মেসেজ"));
	const showCount = () => {
		const words = box.value.split(/\s+/).filter(Boolean).length;
		count.textContent = t`${formatNumber(words)} শব্দ (প্রায় ${formatNumber(MESSAGE_WORDS)}টি লিখুন)`;
	};
	const keep = () => {
		keepAnswer(sitting, key, box.value);
		showCount();
	};
	box.oninput = keep;
	const keys = umlautKeys(box);
	keys.addEventListener("click", keep);
	showCount();
	return [box, keys, count];
};

/** Plays a text as often as the exam allows. */
const playButton = (
	sitting: IMockSitting,
	{ text = "", plays = 0 }: IMockTask,
	key: string,
) => {
	const countLeft = () => plays - (sitting.plays[key] ?? 0);
	const label = h("span");
	const update = () => {
		const left = countLeft();
		label.textContent = left
			? t`শুনুন (${formatNumber(left)} বার)`
			: t("আর শোনা যাবে না");
		play.disabled = !left;
	};
	const showText = () =>
		play.after(
			h("p", {
				className: "note",
				textContent: "শব্দ শোনানো যাচ্ছে না, তাই লেখাটি দেখানো হচ্ছে।",
			}),
			passage(text),
		);
	const play = h(
		"button",
		{
			type: "button",
			className: "soft",
			onclick: () => {
				sitting.plays[key] = (sitting.plays[key] ?? 0) + 1;
				save();
				say(text, { onend: update, onfail: showText });
				play.disabled = true; // until this playing ends, so a double tap doesn't use up both
				label.textContent = t("চলছে…");
			},
		},
		icon("sound"),
		label,
	);
	update();
	return play;
};

const taskText = (sitting: IMockSitting, task: IMockTask, key: string) => {
	if (task.plays) {
		return playButton(sitting, task, key);
	}
	return task.text ? passage(task.text) : null;
};

/** One part as a single paper: answers can be changed until it is handed in or the time is up. */
const showPaper = (sitting: IMockSitting, paper: TMockPaper) => {
	const partIndex = sitting.part;
	const part = paper[partIndex];
	const questions = MockService.getExamQuestions(part, partIndex);
	const selfMarked = MockService.getSelfMarkedQuestions(part, partIndex);
	const endsAt = sitting.endsAt ?? 0;
	const isTimeUp = () => Date.now() >= endsAt;

	const handIn = (late: boolean) => {
		hush();
		Object.assign(sitting, { endsAt: null, late });
		if (selfMarked.length) {
			sitting.marking = true;
		} else {
			sitting.part += 1;
		}
		save();
		go("#mock");
	};
	if (isTimeUp()) {
		handIn(true);
		return;
	}

	const clock = h("span", { textContent: toClock(endsAt - Date.now()) });
	const timer = setInterval(() => {
		clock.textContent = toClock(endsAt - Date.now());
		if (isTimeUp()) {
			handIn(true);
		}
	}, 1000);
	onLeave(() => clearInterval(timer));

	const isBlank = (key: string) =>
		String(sitting.given[key] ?? "").trim() === "";
	/** Everything to answer in this part, and where it is on the page. */
	const places = new Map<string, HTMLElement>();
	const keys = [
		...questions.map(({ key }) => key),
		...part.tasks.flatMap((task, index) =>
			task.write ? [MockService.messageKey(partIndex, index)] : [],
		),
	];
	const countBlank = () => keys.filter(isBlank).length;
	const drawSheet = () => [
		PlatformPage.answerSheet(
			keys.map((key, index) => ({
				label: formatNumber(index + 1),
				isAnswered: !isBlank(key),
				goTo: () => places.get(key)?.scrollIntoView({ block: "center" }),
			})),
		),
	];
	let hasWarned = false;
	const handInButton = button(
		"জমা দিন",
		() => {
			const blank = countBlank();
			if (blank && !hasWarned) {
				hasWarned = true;
				setLabel(
					handInButton,
					t`${formatNumber(blank)}টি উত্তর বাকি। তবু জমা দেবেন?`,
				);
				return;
			}
			handIn(false);
		},
		{ className: "main" },
	);

	const placed = (key: string, element: HTMLElement) => {
		places.set(key, element);
		return element;
	};

	const taskSection = (task: IMockTask, index: number) =>
		h(
			"section",
			{ className: "question" },
			h("p", { className: "small", textContent: task.part }),
			h("p", { textContent: task.intro }),
			taskText(sitting, task, `${partIndex}.${index}`),
			...questions
				.filter((item) => item.task === task)
				.map((item) =>
					placed(
						item.key,
						examQuestion(sitting, item, questions.indexOf(item) + 1),
					),
				),
			...selfMarked
				.filter((item) => item.task === task)
				.map(({ question }) =>
					h("p", { className: "prompt", textContent: question.ask }),
				),
			...(task.write
				? [
						placed(
							MockService.messageKey(partIndex, index),
							h(
								"div",
								{ className: "list" },
								...messageInput(
									sitting,
									MockService.messageKey(partIndex, index),
								),
							),
						),
					]
				: []),
		);

	PlatformPage.showExamPlatform(
		paper,
		partIndex,
		keys.length ? drawSheet : undefined,
	);
	show(
		h(
			"div",
			{ className: "sticky" },
			h("span", { textContent: t`${part.bn} (${part.name})` }),
			clock,
		),
		...part.tasks.map(taskSection),
		handInButton,
	);
};

export const MockPaperPage = { showPaper };
