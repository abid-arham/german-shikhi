import { sayRow } from "../../components/german";
import { show } from "../../lib/screen";
import { state } from "../../lib/store";
import { button, h } from "../../utils/dom";
import { toBangla } from "../../utils/format";
import { LessonService } from "../lesson/lesson.service";
import { LEVELS, WORDS } from "../level/level.data";
import type { ILevel, IWord } from "../level/level.interface";
import { LevelService } from "../level/level.service";
import { TicketService } from "../ticket/ticket.service";

const wordRow = ({ de, bn, pic }: IWord) => sayRow(de, bn, pic);

const wordCard = (words: IWord[]) =>
	h("div", { className: "card", style: "padding: 0" }, ...words.map(wordRow));

/** A level's words, listed once it's opened. */
const levelWords = ({ icon, title }: ILevel, level: number) => {
	const { words } = LevelService.getLevel(level);
	const box = h(
		"details",
		{},
		h("summary", {
			textContent: `${icon} ${title} (${toBangla(words.length)}টি)`,
		}),
	);
	box.addEventListener("toggle", () => box.append(...words.map(wordRow)), {
		once: true,
	});
	return box;
};

const findWords = (words: IWord[], text: string) =>
	words.filter(
		({ de, bn }) => de.toLowerCase().includes(text) || bn.includes(text),
	);

/** Every word of the course, to look up and hear. */
const renderWords = () => {
	const isPaid = TicketService.isPaid();
	// What you've learned stays yours, also without a ticket.
	const open = WORDS.filter(
		(word) => isPaid || state.cards[word.de] || LessonService.isFree(word),
	);
	const results = h("div", { className: "list" });

	const showFound = (text: string) => {
		const found = findWords(open, text);
		results.replaceChildren(
			found.length
				? wordCard(found)
				: h("p", {
						className: "hint",
						textContent: isPaid
							? "এই শব্দটি A1 তালিকায় নেই।"
							: "আপনার শেখা শব্দের মধ্যে এটি নেই।",
					}),
		);
	};
	const showAll = () => {
		if (isPaid) {
			results.replaceChildren(...LEVELS.map(levelWords));
			return;
		}
		results.replaceChildren(
			wordCard(open),
			button("সব শব্দ খুলুন", TicketService.needsTicket, {
				className: "main",
				pic: "ticket",
			}),
		);
	};

	const search = h("input", {
		type: "search",
		name: "search",
		placeholder: "জার্মান বা বাংলায় খুঁজুন",
		oninput: () => {
			const text = search.value.trim().toLowerCase();
			if (text) {
				showFound(text);
			} else {
				showAll();
			}
		},
	});
	search.setAttribute("aria-label", "শব্দ খুঁজুন");
	showAll();

	const learned = Object.keys(state.cards).length;
	show(
		h("h1", { textContent: "শব্দের খাতা" }),
		h("p", {
			textContent: `${toBangla(WORDS.length)}টি A1 শব্দ। আপনি শিখেছেন ${toBangla(learned)}টি। চাপ দিলে উচ্চারণ শুনবেন।`,
		}),
		search,
		results,
	);
};

export const WordPage = { renderWords };
