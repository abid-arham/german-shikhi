export type TArticle = "der" | "die" | "das";

/** A noun's article, or nothing for other words. */
export const articleOf = (german: string) =>
	(/^(der|die|das) /.exec(german)?.[1] ?? "") as TArticle | "";
