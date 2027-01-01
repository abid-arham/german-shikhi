import { globSync, readFileSync } from "node:fs";

export const BANGLA = /[\u0980-\u09e3]/; // letters; digits and ৳ are written by format.ts

/**
 * Every Bangla text in a source file, in the order it's written. The values in a template are left as {}, which is how
 * the translations name it: `${n}টি শব্দ` is "{}টি শব্দ".
 */
export const findTexts = (source: string) => {
	const texts: string[] = [];
	let at = 0;

	const readQuoted = (quote: string) => {
		const start = at++;
		while (source[at] !== quote) {
			at += source[at] === "\\" ? 2 : 1;
		}
		at++;
		const inside = source.slice(start + 1, at - 1).replaceAll("\\'", "'");
		texts.push(JSON.parse(`"${inside.replace(/(?<!\\)"/g, '\\"')}"`));
	};

	const readTemplate = () => {
		let text = "";
		const place = texts.push("") - 1;
		at++;
		while (source[at] !== "`") {
			if (source.startsWith("${", at)) {
				at += 2;
				readCode("}");
				text += "{}";
			} else {
				text += source[at++];
			}
		}
		at++;
		texts[place] = text;
	};

	/** Up to the bracket that closes this piece of code, or the end of the file. */
	const readCode = (end: string) => {
		let open = 0;
		while (at < source.length) {
			const sign = source[at];
			if (source.startsWith("//", at) && source[at - 1] !== ":") {
				at = source.indexOf("\n", at);
			} else if (source.startsWith("/*", at)) {
				at = source.indexOf("*/", at) + 2;
			} else if (
				/[(,=:[!&|?]\s*$/.test(source.slice(at - 3, at)) &&
				/^\/[^/*\n]/.test(source.slice(at, at + 2))
			) {
				at +=
					/^\/(?:\\.|\[(?:\\.|[^\]])*\]|[^/\\[])+\//.exec(source.slice(at))?.[0]
						.length ?? 1; // a pattern
			} else if (sign === '"' || sign === "'") {
				readQuoted(sign);
			} else if (sign === "`") {
				readTemplate();
			} else if (sign === end && !open) {
				at++;
				return;
			} else {
				open += sign === "{" ? 1 : sign === "}" ? -1 : 0;
				at++;
			}
		}
	};

	readCode("");
	return texts.filter((text) => BANGLA.test(text));
};

/** The course's Bangla texts, each once, with the file that has it first. */
export const findAllTexts = () => {
	const all = new Map<string, string>();
	for (const file of globSync("src/**/*.ts").sort()) {
		if (file.includes("/language/")) {
			continue;
		}
		for (const text of findTexts(readFileSync(file, "utf8"))) {
			if (!all.has(text)) {
				all.set(text, file);
			}
		}
	}
	return all;
};
