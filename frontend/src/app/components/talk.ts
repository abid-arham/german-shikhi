import { say } from "../lib/player";
import { save, state } from "../lib/store";
import { button, h, icon, setLabel } from "../utils/dom";

interface IBubbleOptions {
	speaker: string;
	german: string;
	bangla: string;
	/** On the right-hand side, as one's own messages are in a chat. */
	own: boolean;
	/** Shows the Bangla meaning from the start. */
	open?: boolean;
}

/** Something said in a talk. A tap plays it and shows what it means. */
export const bubble = ({
	speaker,
	german,
	bangla,
	own,
	open = false,
}: IBubbleOptions) => {
	const line = h(
		"li",
		{ className: `turn ${own ? "own" : ""} ${open ? "open" : ""}` },
		h("small", { textContent: speaker }),
		h(
			"button",
			{
				type: "button",
				className: "bubble",
				onclick: () => {
					line.classList.add("open");
					say(german);
				},
			},
			h("span", { lang: "de", textContent: german }),
			icon("sound"),
			h("span", { className: "meaning", textContent: bangla }),
		),
	);
	return line;
};

/** The list that a talk's bubbles go in. Screen readers read out each new one. */
export const talkList = () => {
	const talk = h("ol", { className: `talk ${state.storyBn ? "both" : ""}` });
	talk.setAttribute("aria-live", "polite");
	return talk;
};

/** Above a talk: how to hear a line again, and a switch for all the Bangla. */
export const talkHelp = (talk: HTMLElement) => {
	const label = () => (state.storyBn ? "বাংলা লুকান" : "সব কথার বাংলা দেখান");
	const toggle = button(
		label(),
		() => {
			state.storyBn = !state.storyBn;
			save();
			talk.classList.toggle("both", state.storyBn);
			setLabel(toggle, label());
		},
		{ className: "plain" },
	);
	return [
		h("p", {
			className: "hint",
			textContent: "কথায় চাপ দিলে আবার শুনবেন, আর বাংলাও দেখবেন।",
		}),
		toggle,
	];
};
