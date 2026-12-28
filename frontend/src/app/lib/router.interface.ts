export interface IRoute {
	/** Shows the page. `rest` is what follows the page's name in the address. False means there's no such page. */
	// biome-ignore lint/suspicious/noConfusingVoidType: most pages have nothing to return
	render: (rest: string) => boolean | void;
	/** Runs first, like a middleware. True means it sent the visitor elsewhere. */
	guard?: () => boolean;
	/** The menu entry this page belongs to, if it isn't its own. */
	menu?: string;
	/** Hides the menu. */
	busy?: boolean;
}

export type TRoutes = Record<string, IRoute>;
