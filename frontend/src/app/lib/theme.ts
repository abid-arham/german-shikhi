export type TTheme = "light" | "dark";

const KEY = "german-shikhi:theme"; // index.html reads it too, before anything is drawn

const root = document.documentElement;

/** Until someone chooses, it's what their phone or computer is set to. */
export const getTheme = (): TTheme =>
	root.dataset.theme === "dark" ? "dark" : "light";

export const setTheme = (theme: TTheme) => {
	root.dataset.theme = theme;
	localStorage.setItem(KEY, theme);
};
