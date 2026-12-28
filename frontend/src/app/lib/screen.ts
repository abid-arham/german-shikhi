import type { TChild } from "../utils/dom";
import { isPresent } from "../utils/dom";

type TLayout = "wide" | "landing";

const mainElement = () => document.getElementById("app") as HTMLElement;
const menuElement = () => document.getElementById("nav") as HTMLElement;

/** Puts a new screen up. */
export const show = (...children: TChild[]) => {
	const main = mainElement();
	document.body.classList.remove("wide", "landing");
	main.replaceChildren(...children.filter(isPresent));
	scrollTo({ top: 0, behavior: "instant" });
	main.focus({ preventScroll: true });
};

export const setLayout = (layout: TLayout) =>
	document.body.classList.add(layout);

/** Lessons, games and exams hide the menu. */
export const setBusy = (busy: boolean) => {
	document.body.classList.toggle("busy", busy);
	menuElement().hidden = busy;
};

export const fillMenu = (...links: HTMLAnchorElement[]) =>
	menuElement().append(...links);

export const markInMenu = (page: string) => {
	for (const link of menuElement().querySelectorAll("a")) {
		link.toggleAttribute("aria-current", link.hash === `#${page}`);
	}
};
