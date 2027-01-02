import type { TChild } from "../utils/dom";
import { h, isPresent } from "../utils/dom";

/** "wide" has two columns on wide screens, "columns" three. */
type TLayout = "wide" | "columns" | "landing";

const mainElement = () => document.getElementById("app") as HTMLElement;
const menuElement = () => document.getElementById("nav") as HTMLElement;
const settingsElement = () =>
	document.getElementById("settings") as HTMLElement;

/** Drawn again with every screen and every answer, so the numbers stay right. */
type TDraw = () => TChild[];

interface ISurroundings {
	scenery?: HTMLElement;
	left?: TDraw;
	right?: TDraw;
}

let redraws: (() => void)[] = [];

export const refreshSurroundings = () => {
	for (const redraw of redraws) {
		redraw();
	}
};

const addBeside = (side: string, draw: TDraw) => {
	const element = h("aside", { className: `beside ${side}` });
	redraws.push(() => element.replaceChildren(...draw().filter(isPresent)));
	document.body.append(element);
};

/** Puts something beside the task, for wide screens, and a view under it. */
export const setSurroundings = ({ scenery, left, right }: ISurroundings) => {
	for (const old of document.querySelectorAll(".beside, .scenery")) {
		old.remove();
	}
	redraws = [];
	if (left) {
		addBeside("left", left);
	}
	if (right) {
		addBeside("right", right);
	}
	if (scenery) {
		document.body.append(scenery);
	}
	refreshSurroundings();
};

/** How far along the task is, from 0 to 1. It moves the train. */
export const setProgress = (share: number) =>
	document.body.style.setProperty("--way", String(share));

/** Puts a new screen up. */
export const show = (...children: TChild[]) => {
	const main = mainElement();
	document.body.classList.remove("wide", "columns", "landing");
	main.replaceChildren(...children.filter(isPresent));
	refreshSurroundings();
	scrollTo({ top: 0, behavior: "instant" });
	main.focus({ preventScroll: true });
};

/** The landing page has no menu: it leads in by its own buttons. */
export const setLayout = (layout: TLayout) => {
	document.body.classList.add(layout);
	if (layout === "landing") {
		menuElement().hidden = true;
	}
};

let canUseMenu = () => true;

/** Lessons, games and exams hide the menu and the settings. */
export const setBusy = (busy: boolean) => {
	document.body.classList.toggle("busy", busy);
	menuElement().hidden = busy || !canUseMenu();
	settingsElement().hidden = busy;
	setSurroundings({});
};

export const nameMenu = (name: string) =>
	menuElement().setAttribute("aria-label", name);

/** `isAllowed` is asked again on every page. */
export const fillMenu = (
	isAllowed: () => boolean,
	...links: HTMLAnchorElement[]
) => {
	canUseMenu = isAllowed;
	menuElement().append(...links);
};

export const markInMenu = (page: string) => {
	for (const link of menuElement().querySelectorAll("a")) {
		link.toggleAttribute("aria-current", link.hash === `#${page}`);
	}
};
