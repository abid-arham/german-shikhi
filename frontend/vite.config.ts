import { defineConfig } from "vite";

export default defineConfig({
	// The site lives in a folder on GitHub Pages, so every address in it is relative.
	base: "./",
	build: {
		target: "es2022",
		modulePreload: false,
		rolldownOptions: {
			input: { app: "index.html", sw: "src/worker/sw.ts" },
			// Fixed names: the service worker lists the files it keeps for offline use.
			output: {
				entryFileNames: "[name].js",
				chunkFileNames: "[name].js",
				assetFileNames: "[name][extname]",
			},
		},
	},
});
