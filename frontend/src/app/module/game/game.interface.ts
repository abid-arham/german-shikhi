import type { TChild } from "../../utils/dom";

export type TGameId = "articles" | "numbers" | "letters";

export interface IGame {
	icon: string;
	label: string;
	about: string;
}

export interface IGameResult {
	right: number;
	/** How many were asked. Not set when the clock decided. */
	total?: number;
	/** Whether this result can become the best score. */
	counts?: boolean;
	restart: () => void;
	extra?: TChild;
}
