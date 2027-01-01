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
	moon: "M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z",
	sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4",
	/** WhatsApp's own logo: a filled shape, not a line drawing like the others. */
	whatsapp:
		"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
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
