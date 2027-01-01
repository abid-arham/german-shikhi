import { isTranslated, t } from "../language/language";

export type TChild = Node | string | null | undefined;

/** An element's own properties. `style` is written as text, as in HTML. */
export type TProps<K extends keyof HTMLElementTagNameMap> = Partial<
	Omit<HTMLElementTagNameMap[K], "style">
> & { style?: string };

export type TIconName = keyof typeof ICONS;

interface IButtonOptions extends Omit<TProps<"button">, "onclick" | "type"> {
	pic?: TIconName;
}

const SVG = "http://www.w3.org/2000/svg";

const ICONS = {
	sound:
		"M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11",
	back: "M15 5l-7 7 7 7",
	close: "M6 6l12 12M18 6L6 18",
	check: "M5 12.5l4.5 4.5L19 7.5",
	play: "M8 5.5v13l10.5-6.5z",
	lock: "M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9h-13z",
	mic: "M12 3.5a2.8 2.8 0 0 0-2.8 2.8v5a2.8 2.8 0 0 0 5.6 0v-5A2.8 2.8 0 0 0 12 3.5zM6 11.5a6 6 0 0 0 12 0M12 17.5v3",
	stop: "M7 7h10v10H7z",
	share: "M12 15V4M8 7.5L12 3.5l4 4M5 12.5v7h14v-7",
	route:
		"M7 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM17 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM9.5 17.5H14a4 4 0 0 0 4-4V9",
	book: "M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3zM5 16.5a3 3 0 0 1 3-3h11",
	ticket:
		"M4 7h16v3.5a1.8 1.8 0 0 0 0 3.5V17H4v-3a1.8 1.8 0 0 0 0-3.5zM14 7v10",
	hall: "M4 9.5v5M7 7v10M17 7v10M20 9.5v5M7 12h10",
	table: "M4 6h16v12H4zM4 10.5h16M10 6v12",
	calendar: "M5 6h14v13H5zM5 10.5h14M9 3.5V8M15 3.5V8",
	phone:
		"M8 3.5h8a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1zM11 17.5h2",
	globe:
		"M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17",
	moon: "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z",
	sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
	whatsapp:
		"M4 20l1.3-4A8.3 8.3 0 1 1 8.3 19zM9 8.6c0 3.6 2.8 6.4 6.4 6.4l.9-1.8-2.2-1.2-.9.9c-1.1-.5-1.9-1.3-2.4-2.4l.9-.9-1.2-2.2z",
	train:
		"M7 4h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM5 11h14M9 14h.01M15 14h.01M8.5 17l-2 3M15.5 17l2 3",
} as const;

export const isPresent = (child: TChild): child is Node | string =>
	child !== null && child !== undefined;

const isGerman = (text: string) =>
	/[a-zäöü]/i.test(text) && !/[\u0980-\u09ff]/.test(text);

/** Keeps "Berlin-এ" on one line. */
const joinEndings = (text: string) =>
	text.replace(/([a-zäöüß])-(?=[\u0980-\u09ff])/gi, "$1-\u2060");

/** Puts a Bangla text into an element in the chosen language. German-only text is marked as German for screen readers. */
export const setText = (element: HTMLElement, text: string) => {
	element.textContent = joinEndings(t(text));
	if (isGerman(text) && !isTranslated(text)) {
		element.lang ||= "de";
	}
};

/** Builds an element. Text always goes in as text, never as HTML, and in the chosen language. */
export const h = <K extends keyof HTMLElementTagNameMap>(
	tag: K,
	props: TProps<K> = {},
	...children: TChild[]
): HTMLElementTagNameMap[K] => {
	const element = document.createElement(tag);
	const { textContent, ...rest } = props;
	Object.assign(element, rest);
	for (const name of ["placeholder", "title"] as const) {
		if (name in rest) {
			element.setAttribute(name, t(String(rest[name as keyof typeof rest])));
		}
	}
	if (textContent) {
		setText(element, textContent);
	}
	element.append(
		...children
			.filter(isPresent)
			.map((child) => (typeof child === "string" ? t(child) : child)),
	);
	return element;
};

export const svg = (
	viewBox: string,
	paths: readonly string[],
	className = "",
) => {
	const drawing = document.createElementNS(SVG, "svg");
	drawing.setAttribute("viewBox", viewBox);
	drawing.setAttribute("aria-hidden", "true");
	if (className) {
		drawing.setAttribute("class", className);
	}
	for (const d of paths) {
		const path = document.createElementNS(SVG, "path");
		path.setAttribute("d", d);
		drawing.append(path);
	}
	return drawing;
};

export const icon = (name: TIconName) => svg("0 0 24 24", [ICONS[name]]);

export const button = (
	label: string,
	onclick: (event: MouseEvent) => void,
	{ className = "", pic, ...props }: IButtonOptions = {},
) =>
	h(
		"button",
		{ type: "button", className, onclick, ...props },
		pic ? icon(pic) : null,
		h("span", { textContent: label }),
	);

export const setLabel = (target: HTMLButtonElement, label: string) => {
	const text = target.querySelector("span");
	if (text) {
		setText(text, label);
	}
};

/** A place for feedback that screen readers read out. */
export const statusBox = (className = "") => {
	const box = h("div", { className });
	box.setAttribute("role", "status");
	return box;
};

/** Replaces the buttons at the end of a screen and moves on to the first of them. */
export const showNext = (end: HTMLElement, ...buttons: HTMLButtonElement[]) => {
	end.replaceChildren(...buttons);
	buttons[0]?.focus({ preventScroll: true });
};

/** A question that opens to show its answer. */
export const foldedAnswer = (question: string, answer: string) =>
	h(
		"details",
		{},
		h("summary", { textContent: question }),
		h("p", { textContent: answer }),
	);
