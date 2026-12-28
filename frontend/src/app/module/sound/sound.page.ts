import { stats } from "../../components/progress";
import { say } from "../../lib/player";
import { go } from "../../lib/router";
import { show } from "../../lib/screen";
import { button, h } from "../../utils/dom";
import { LetterPage } from "../game/letter.page";
import { LETTERS, SOUNDS } from "./sound.data";
import type { TLetter, TSound } from "./sound.interface";
import { SoundService } from "./sound.service";

const letterButton = ([letter, name]: TLetter) =>
	h(
		"button",
		{
			type: "button",
			className: "soft",
			onclick: () => say(SoundService.letterText(letter)),
		},
		h("b", { lang: "de", textContent: letter }),
		h("small", { textContent: name }),
	);

const soundCard = ([spelling, sound, examples]: TSound) =>
	h(
		"section",
		{ className: "card sound" },
		h("b", { textContent: spelling }),
		h("p", { textContent: sound }),
		h(
			"div",
			{ className: "chips" },
			...examples.map((text) =>
				button(text, () => say(text), { className: "soft", pic: "sound" }),
			),
		),
	);

/** The alphabet and the spellings that surprise a Bangla speaker. */
const renderSounds = () =>
	show(
		h(
			"header",
			{ className: "top" },
			button("অনুশীলন", () => go("#practice"), {
				className: "plain",
				pic: "back",
			}),
			stats(),
		),
		h("h1", { textContent: "জার্মান উচ্চারণ" }),
		h("p", {
			textContent:
				"জার্মানে যা লেখা, প্রায় তা-ই পড়া হয়। এই নিয়মগুলো জানলে নতুন শব্দও ঠিক পড়তে পারবেন।",
		}),
		h("h2", { textContent: "বর্ণমালা" }),
		h("p", {
			className: "small",
			textContent: "পরীক্ষায় নিজের নাম বানান করে বলতে হয়। চাপ দিয়ে শুনুন।",
		}),
		h("div", { className: "letters" }, ...LETTERS.map(letterButton)),
		button("শুনে বর্ণ চিনুন", LetterPage.startLetters, {
			className: "main",
			pic: "play",
		}),
		h("h2", { textContent: "যেখানে সবাই আটকায়" }),
		...SOUNDS.map(soundCard),
	);

export const SoundPage = { renderSounds };
