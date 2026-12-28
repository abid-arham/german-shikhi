import { h, svg } from "../utils/dom";
import { skyline } from "./sign";

const CAR = "M2 6h30v15H2z";
const NOSE = "M34 6h12q10 0 16 15H34z";
const STRIPE = "M2 16h30v2.5H2zM34 16h26l1.3 2.5H34z";
const WINDOWS =
	"M5 9.5h6v4H5zM14 9.5h6v4h-6zM23 9.5h6v4h-6zM37 9.5h6v4h-6zM46 9.5h2.5q3.5 1 5 4H46z";

export const train = () =>
	svg("0 0 64 24", [CAR + NOSE, STRIPE, WINDOWS], "train");

export interface ITownInView {
	town: string;
	/** Which screens have room for it: "near" all, "mid" all but phones, "far" only wide, low ones. */
	reach: "near" | "mid" | "far";
}

/** The towns along the bottom of a task, and a train that moves with the task's progress. */
export const scenery = (towns: ITownInView[]) => {
	const view = h(
		"div",
		{ className: "scenery" },
		...towns.map(({ town, reach }) =>
			h(
				"div",
				{ className: reach },
				skyline(town),
				h("span", { lang: "de", textContent: town }),
			),
		),
		h("div", { className: "track" }, train()),
	);
	view.setAttribute("aria-hidden", "true");
	return view;
};
