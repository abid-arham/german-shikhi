import { h } from "../utils/dom";
import { train } from "./scenery";
import { skyline } from "./sign";

/** Which town the train is in, from 0. The first at the top of the page, the last at its end. */
export const townAt = (way: number, towns: number) =>
	Math.min(towns - 1, Math.max(0, Math.floor(way * towns)));

/** How far the page is scrolled, from 0 to 1. */
const scrolledShare = () => {
	const { scrollHeight, clientHeight } = document.documentElement;
	const longest = scrollHeight - clientHeight;
	return longest > 0 ? Math.min(1, Math.max(0, scrollY / longest)) : 0;
};

/**
 * The route from one side of the screen to the other, and its line, which fills up as the page is scrolled.
 * The line is an element of its own: it stays at the top when the towns and the train have scrolled away.
 * Phones have room for a few towns, so there the towns move along.
 */
export const routeBand = (towns: string[]) => {
	const stops = towns.map((town) =>
		h(
			"div",
			{ className: "town-stop" },
			skyline(town),
			h("span", { lang: "de", textContent: town }),
		),
	);
	const band = h(
		"div",
		{ className: "route-band" },
		h("div", { className: "town-stops" }, ...stops),
	);
	const line = h("div", { className: "track read" }, train());
	for (const element of [band, line]) {
		element.setAttribute("aria-hidden", "true"); // the map further down says it in words
	}

	const update = () => {
		if (!band.isConnected) {
			resizes.disconnect();
			removeEventListener("scroll", update);
			return;
		}
		const way = scrolledShare();
		const now = townAt(way, towns.length);
		line.style.setProperty("--way", String(way));
		stops.forEach((stop, index) => {
			stop.classList.toggle("reached", index <= now);
			stop.classList.toggle("now", index === now);
		});
		band.scrollLeft = way * (band.scrollWidth - band.clientWidth);
	};
	// The page also gets longer or shorter: a question opens, pictures and fonts load, the window changes.
	const resizes = new ResizeObserver(update);
	resizes.observe(document.body);
	addEventListener("scroll", update, { passive: true });
	return [band, line];
};
