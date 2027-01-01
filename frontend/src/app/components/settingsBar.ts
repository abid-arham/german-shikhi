import { language, setLanguage, t } from "../language/language";
import { getTheme, setTheme } from "../lib/theme";
import { h, icon } from "../utils/dom";

const SLIDE_MS = 200; // as long as the knob takes in style.css

/** Two choices side by side with a knob on the chosen one. Pressing anywhere slides it to the other. */
const slider = (
	label: string,
	isSecond: boolean,
	choices: readonly [Node, Node],
	onslide: (isSecond: boolean) => void,
) => {
	const button = h(
		"button",
		{ type: "button", className: "slider", role: "switch", ariaLabel: label },
		...choices,
	);
	button.ariaChecked = String(isSecond);
	button.onclick = () => {
		const isNowSecond = button.ariaChecked !== "true";
		button.ariaChecked = String(isNowSecond);
		onslide(isNowSecond);
	};
	return button;
};

/** Each language is named in itself, so those who can't read this page find theirs. */
const languageName = (lang: string, name: string) => {
	const word = h("span", { lang });
	word.textContent = name; // not translated
	return word;
};

const languageSlider = () =>
	slider(
		"English",
		language === "en",
		[languageName("bn", "বাংলা"), languageName("en", "EN")],
		(isEnglish) => {
			// The page opens again in the new language, so let the knob arrive first.
			setTimeout(() => setLanguage(isEnglish ? "en" : "bn"), SLIDE_MS);
		},
	);

const themeSlider = () =>
	slider(
		t("ডার্ক মোড"),
		getTheme() === "dark",
		[icon("sun"), icon("moon")],
		(isDark) => setTheme(isDark ? "dark" : "light"),
	);

/** Light or dark, Bangla or English. At the top of every page except during lessons, games and exams. */
export const fillSettingsBar = () =>
	document.getElementById("settings")?.replaceChildren(
		h("span", { className: "title", textContent: "জার্মান শিখি" }), // only on phones, on the welcome page
		languageSlider(),
		themeSlider(),
	);
