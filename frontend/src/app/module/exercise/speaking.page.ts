import { german, listenButtons } from "../../components/german";
import { showReward } from "../../components/progress";
import { hush, say } from "../../lib/player";
import { show } from "../../lib/screen";
import { cleanUp, onLeave } from "../../lib/session";
import type { TIconName } from "../../utils/dom";
import { button, h, icon, statusBox } from "../../utils/dom";
import { shuffle } from "../../utils/shuffle";
import { LEVELS } from "../level/level.data";
import type { TSentence } from "../level/level.interface";
import { LevelResult } from "../level/level.result";
import { LevelService } from "../level/level.service";
import type { IRoundResult } from "./exercise.interface";
import type { IRecording } from "./recorder.service";
import { RecorderService } from "./recorder.service";
import { RoundService } from "./round.service";

const SENTENCES = 5;

const showSentence = ([text, meaning]: TSentence) => {
	const own = statusBox("list");
	let recording: IRecording | null = null;
	let address = "";

	cleanUp(); // the card before this one
	onLeave(() => {
		recording?.cancel();
		URL.revokeObjectURL(address);
	});

	const setMicrophone = (label: string, pic: TIconName, className: string) => {
		microphone.className = className;
		microphone.replaceChildren(icon(pic), h("span", { textContent: label }));
	};

	const showRecording = (recorded: Blob) => {
		recording = null;
		if (!microphone.isConnected) {
			return;
		}
		URL.revokeObjectURL(address);
		address = URL.createObjectURL(recorded);
		own.replaceChildren(
			h("p", {
				className: "hint",
				textContent: "আপনার কণ্ঠ শুনুন, তারপর জার্মান কণ্ঠের সঙ্গে মেলান।",
			}),
			h("audio", { controls: true, src: address, style: "width: 100%" }),
		);
		setMicrophone("আবার রেকর্ড করুন", "mic", "main");
	};

	const record = async () => {
		if (recording) {
			recording.stop();
			return;
		}
		hush();
		microphone.disabled = true; // while the phone asks for permission
		try {
			const started = await RecorderService.startRecording(showRecording);
			if (!microphone.isConnected) {
				started.cancel(); // left the card while the phone was asking
				return;
			}
			recording = started;
			setMicrophone("থামান", "stop", "no recording");
		} catch {
			own.replaceChildren(
				h("p", {
					className: "note",
					textContent: "মাইক্রোফোন পাওয়া যায়নি। রেকর্ড ছাড়াই জোরে জোরে বলুন।",
				}),
			);
		} finally {
			microphone.disabled = false;
		}
	};

	const microphone = h("button", { type: "button", onclick: record });
	setMicrophone("রেকর্ড করুন", "mic", "main");

	show(
		RoundService.roundProgress("বলে দেখুন"),
		h("p", { className: "bn", textContent: meaning }),
		german(text, "sentence"),
		listenButtons(text),
		microphone,
		own,
		h("p", {
			className: "hint",
			textContent: "রেকর্ডিং আপনার ফোনেই থাকে, কোথাও পাঠানো হয় না।",
		}),
		h(
			"div",
			{ className: "end" },
			button(
				"পরের বাক্য",
				() => {
					RoundService.countRight();
					RoundService.nextQuestion();
				},
				{ className: "soft" },
			),
		),
	);
	say(text);
};

const showSpeakingDone = (level: number, { right }: IRoundResult) => {
	LevelService.markDone(level, "say");
	showReward({
		stars: right,
		title: "দারুণ বলেছেন!",
		picture: "🗣️",
		lines: ["প্রতিদিন একটু করে জোরে বলুন।"],
		buttons: [LevelResult.okButton()],
	});
};

/** Speaking practice: hear a sentence, record yourself, compare. */
const startSpeaking = (level: number) =>
	RoundService.startRound({
		level,
		questions: shuffle(LEVELS[level].sentences).slice(0, SENTENCES),
		showQuestion: showSentence,
		showResult: (result) => showSpeakingDone(level, result),
	});

export const SpeakingPage = { startSpeaking };
