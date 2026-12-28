import { hush } from "./player";
import type { IRoute, TRoutes } from "./router.interface";
import { markInMenu, setBusy } from "./screen";
import { cleanUp, closeSession, openSession } from "./session";

const HOME = "today";
const LANDING = ["", "#welcome"];

const routes = new Map<string, IRoute>();

/** Adds a module's pages, the way app.use() does in the backend. */
export const useRoutes = (moduleRoutes: TRoutes) => {
	for (const [name, route] of Object.entries(moduleRoutes)) {
		routes.set(name, route);
	}
};

/** "#pay-wait-12" is the page "pay" with "wait-12"; "#ticket=ab-c" is the page "ticket" with "ab-c". */
const readAddress = () => {
	const [, page = "", rest = ""] =
		/^#?([a-z]*)[-=]?(.*)$/.exec(location.hash) ?? [];
	return { page, rest };
};

const open = (page: string, rest: string) => {
	const route = routes.get(page);
	if (!route) {
		return false;
	}
	if (route.guard?.()) {
		return true;
	}
	setBusy(route.busy ?? false);
	markInMenu(route.menu ?? page);
	return route.render(rest) !== false;
};

/** Shows the page of the current address. */
export const renderRoute = () => {
	cleanUp();
	hush();
	closeSession();

	const { page, rest } = readAddress();
	if (!open(page, rest)) {
		// #play after a reload, or an unknown address
		history.replaceState(null, "", `#${HOME}`);
		open(HOME, "");
	}
};

export const go = (hash: string) => {
	if (location.hash === hash) {
		renderRoute();
	} else {
		location.hash = hash;
	}
};

export const goHome = () => go(`#${HOME}`);

/** Goes to a page in place of the current one, so that Back doesn't return here. */
export const replaceWith = (hash: string) => location.replace(hash);

/** Starts a lesson, game or test over the current page. Going back leaves it. */
export const beginSession = () => {
	if (LANDING.includes(location.hash)) {
		history.pushState(null, "", `#${HOME}`); // leaving leads to the daily plan, not back to the landing page
	}
	history.pushState(null, "", "#play");
	setBusy(true);
	return openSession();
};

export const leave = () => history.back();

/** Leaves the finished session, then starts another one from the page below it. */
export const leaveAndStart = (start: () => void) => {
	history.back();
	addEventListener("popstate", () => setTimeout(start), { once: true });
};

export const startRouter = () => {
	addEventListener("popstate", renderRoute); // also fires when an address in the menu is followed
	renderRoute();
};
