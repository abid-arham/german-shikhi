import { language, setLanguage, t } from "../language/language";
import { getTheme, setTheme } from "../lib/theme";
import { h, icon } from "../utils/dom";

const themeButton = () => {
	const word = h("span");
	const button = h("button", { type: "button", className: "soft" });

	const draw = () => {
		const isDark = getTheme() === "dark";
		word.textContent = t(isDark ? "লাইট" : "ডার্ক");
		button.ariaLabel = t(isDark ? "লাইট মোড" : "ডার্ক মোড");
		button.replaceChildren(icon(isDark ? "sun" : "moon"), word);
	};
	button.onclick = () => {
		setTheme(getTheme() === "dark" ? "light" : "dark");
		draw();
	};
	draw();
	return button;
};

/** Names the other language in that language, so those who can't read this page find it. */
const languageButton = () => {
	const next = language === "bn" ? "en" : "bn";
	const word = h("span", { lang: next });
	word.textContent = next === "en" ? "English" : "বাংলা";
	return h(
		"button",
		{ type: "button", className: "soft", onclick: () => setLanguage(next) },
		icon("globe"),
		word,
	);
};

/** Light or dark, Bangla or English. At the top of every page except during lessons, games and exams. */
export const fillSettingsBar = () =>
	document.getElementById("settings")?.replaceChildren(
		h("span", { className: "title", textContent: "জার্মান শিখি" }), // only on phones, on the welcome page
		languageButton(),
		themeButton(),
	);
