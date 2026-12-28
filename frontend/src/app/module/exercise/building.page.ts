import { german, listenButtons, verdict } from "../../components/german";
import { say } from "../../lib/player";
import { show } from "../../lib/screen";
import { button, h, showNext, statusBox } from "../../utils/dom";
import { shuffle } from "../../utils/shuffle";
import { LEVELS } from "../level/level.data";
import type { TSentence } from "../level/level.interface";
import { LevelResult } from "../level/level.result";
import { ExerciseService } from "./exercise.service";
import { RoundService } from "./round.service";

const showSentence = ([text, meaning]: TSentence) => {
	const tiles = ExerciseService.createTiles(text);
	const chosen: number[] = []; // positions in `tiles`, in the order tapped
	const line = h("div", { className: "tiles answer" });
	const bank = h("div", { className: "tiles" });
	const feedback = statusBox();
	let isChecked = false;

	const tile = (word: string, className: string, onclick: () => void) =>
		h("button", {
			type: "button",
			className,
			lang: "de",
			textContent: word,
			disabled: isChecked,
			onclick: () => {
				onclick();
				draw();
			},
		});

	/** Tapping a tile below adds it; tapping a placed one sends it back. */
	const draw = () => {
		line.replaceChildren(
			...chosen.map((at, place) =>
				tile(tiles[at], "", () => chosen.splice(place, 1)),
			),
		);
		bank.replaceChildren(
			...tiles.map((word, at) =>
				tile(word, `soft ${chosen.includes(at) ? "used" : ""}`, () =>
					chosen.push(at),
				),
			),
		);
		check.disabled = chosen.length !== tiles.length;
	};

	const check = button("মিলিয়ে দেখুন", () => {
		isChecked = true;
		const right = ExerciseService.isBuiltRight(
			chosen.map((at) => tiles[at]),
			text,
		);
		if (right) {
			RoundService.countRight();
		}
		draw();
		bank.remove();
		feedback.replaceChildren(
			verdict(
				right,
				right ? "ঠিক!" : "হয়নি। সঠিক বাক্য:",
				german(text, "sentence"),
			),
			h("p"),
			listenButtons(text),
		);
		say(text);
		showNext(end, button("পরের বাক্য", RoundService.nextQuestion));
	});
	const end = h("div", { className: "end" }, check);

	show(
		RoundService.roundProgress("বাক্য সাজান"),
		h("p", { className: "bn", textContent: meaning }),
		h("p", {
			className: "hint",
			textContent:
				"জার্মান শব্দগুলো ঠিক ক্রমে সাজান। ভুল হলে সাজানো শব্দে চাপ দিয়ে ফেরত আনুন।",
		}),
		line,
		bank,
		feedback,
		end,
	);
	draw();
};

/** Sentence building: tap the German word tiles into the right order. */
const startBuilding = (level: number) =>
	RoundService.startRound({
		level,
		questions: shuffle(LEVELS[level].sentences),
		showQuestion: showSentence,
		showResult: (result) => LevelResult.showTaskDone(level, "build", result),
	});

export const BuildingPage = { startBuilding };
