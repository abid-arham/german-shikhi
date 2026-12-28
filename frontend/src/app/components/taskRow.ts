import { h, icon } from "../utils/dom";

interface ITaskRowOptions {
	done: boolean;
	open: boolean;
	/** Whether a finished task can be done again. */
	again?: boolean;
	onclick: () => void;
}

/** A row in a task list: a tick when done, a lock when not open yet. */
export const taskRow = (
	label: string,
	{ done, open, again = false, onclick }: ITaskRowOptions,
) => {
	const look = done ? "done" : open ? "" : "soft";
	return h(
		"button",
		{
			type: "button",
			className: `task ${look}`,
			disabled: !open || (done && !again),
			onclick,
		},
		h("span", { textContent: label }),
		icon(done ? "check" : open ? "play" : "lock"),
	);
};
