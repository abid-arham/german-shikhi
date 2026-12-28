// Prints every text that needs a recording, for make-audio.py: [file name, text, voices]
import "../tests/setup";
import { audioName } from "../src/app/utils/audioName";

const main = async () => {
	const { RECORDINGS } = await import("../src/app/module/sound/recording.data");
	const items = [...RECORDINGS].map(([text, voices]) => [
		audioName(text),
		text,
		voices,
	]);
	console.log(JSON.stringify(items));
};

main();
