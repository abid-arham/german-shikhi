import { stats } from "../../components/progress";
import { t } from "../../language/language";
import { go, renderRoute } from "../../lib/router";
import { setLayout, show } from "../../lib/screen";
import { save, state } from "../../lib/store";
import { dayOf } from "../../utils/date";
import { button, h } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { InsightPage } from "../insight/insight.page";
import { LessonPage } from "../lesson/lesson.page";
import { ReviewService } from "../lesson/review.service";
import { LEVELS, WORDS } from "../level/level.data";
import { TicketPage } from "../ticket/ticket.page";
import { TicketService } from "../ticket/ticket.service";
import { JourneyMap } from "./journey.map";
import { JourneyService } from "./journey.service";

const TOO_MANY_LESSONS = 10;

const countdownText = (examDay: string) => {
	const lessonsLeft = JourneyService.countLessonsLeft();
	const { days, lessonsPerDay } = JourneyService.getPace(
		examDay,
		lessonsLeft,
		Date.now(),
	);
	if (days < 0) {
		return "পরীক্ষার তারিখ পেরিয়ে গেছে।";
	}
	if (days === 0) {
		return "আজ আপনার পরীক্ষা। Viel Erfolg!";
	}
	const left = t`পরীক্ষার ${formatNumber(days)} দিন বাকি।`;
	if (!lessonsLeft) {
		return t`${left} সব পাঠ শেষ, এবার মক পরীক্ষা দিন।`;
	}
	if (lessonsPerDay > TOO_MANY_LESSONS) {
		return t`${left} সব পাঠ শেষ করার সময় নেই। শেখা শব্দ ঝালাই করুন আর মক পরীক্ষা দিন।`;
	}
	return t`${left} দিনে ${formatNumber(lessonsPerDay)}টি পাঠ করলে সময়মতো শেষ হবে।`;
};

/** The exam countdown: how many lessons a day finish the course in time. */
const examCountdown = () => {
	const input = h("input", {
		type: "date",
		name: "exam-day",
		value: state.examDay ?? "",
		min: dayOf(Date.now()),
		onchange: () => {
			if (input.value) {
				state.examDay = input.value;
			} else {
				delete state.examDay;
			}
			save();
			renderRoute();
		},
	});
	const editor = h(
		"label",
		{ hidden: true },
		h("span", { textContent: "পরীক্ষার তারিখ" }),
		input,
	);
	const edit = button(
		state.examDay ? "তারিখ বদলান" : "পরীক্ষার তারিখ ঠিক করুন",
		() => {
			editor.hidden = false;
			edit.hidden = true;
			input.focus();
		},
		{ className: "plain" },
	);
	return h(
		"div",
		{},
		state.examDay
			? h("p", { textContent: countdownText(state.examDay) })
			: null,
		edit,
		editor,
	);
};

const nextStepButton = () => {
	const step = JourneyService.findNextStep();
	if (!step) {
		return button("মক পরীক্ষা দিন", () => go("#mock"), {
			className: "main",
			pic: "play",
		});
	}
	return button(step.label, step.start, {
		className: "main",
		pic: TicketService.isPaid() || step.free ? "play" : "lock",
	});
};

const reviewButton = () => {
	const due = ReviewService.getDueWords(WORDS);
	if (!due.length) {
		return null;
	}
	return button(
		t`${formatNumber(due.length)}টি পুরোনো শব্দ ঝালাই করুন`,
		() => LessonPage.startLesson({ due, fresh: [] }),
		{ className: "review" },
	);
};

/** The daily plan: what to do next, and the route. */
const renderToday = () => {
	const step = JourneyService.findNextStep();
	show(
		h(
			"div",
			{ className: "side" },
			h(
				"header",
				{ className: "top" },
				h("span", { className: "title", textContent: "জার্মান শিখি" }),
				stats(),
			),
			h(
				"section",
				{ className: "today" },
				h("h2", {
					textContent: step
						? t`আজকের যাত্রা: ${LEVELS[step.level].town}`
						: "আপনি Berlin-এ! এবার মক পরীক্ষা।",
				}),
				nextStepButton(),
				reviewButton(),
				TicketPage.ticketNote(),
				examCountdown(),
			),
			InsightPage.progressCard(),
			button("কোর্সের পরিচিতি দেখুন", () => go(""), { className: "plain" }),
		),
		JourneyMap.routeMap(),
		h(
			"div",
			{ className: "side" },
			InsightPage.wordOfDayCard(),
			InsightPage.missedCard(),
		),
	);
	setLayout("columns");
};

export const JourneyPage = { renderToday };
