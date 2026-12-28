import type { IState } from "./store.interface";

const KEY = "german-shikhi:v2";

const load = (): IState => {
	const kept = JSON.parse(
		localStorage.getItem(KEY) ?? "null",
	) as Partial<IState> | null;
	return { cards: {}, done: {}, stars: 0, streak: 0, ...kept };
};

export const state: IState = load();

export const save = () => localStorage.setItem(KEY, JSON.stringify(state));

/** Someone who hasn't studied a single word yet. */
export const isNewLearner = () => !Object.keys(state.cards).length;
