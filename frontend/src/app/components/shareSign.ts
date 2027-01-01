import config from "../config";
import { t } from "../language/language";
import { h } from "../utils/dom";
import { SKYLINES } from "./skyline.data";

const SIZE = 1080;
const ROAD = "#0a4d86";

const drawSkyline = (canvas: CanvasRenderingContext2D, town: string) => {
	const [shapes, holes] = SKYLINES[town];
	canvas.save();
	canvas.translate(90, 183); // 900 wide, standing on the sign
	canvas.scale(2.25, 2.25);
	canvas.fillStyle = "#7fb2da";
	canvas.fill(new Path2D(shapes));
	canvas.fillStyle = ROAD;
	canvas.fill(new Path2D(holes));
	canvas.restore();
};

const drawSign = (canvas: CanvasRenderingContext2D) => {
	const box = (color: string, inset: number, radius: number) => {
		canvas.fillStyle = color;
		canvas.beginPath();
		canvas.roundRect(
			90 + inset,
			450 + inset,
			900 - 2 * inset,
			400 - 2 * inset,
			radius,
		);
		canvas.fill();
	};
	box("#ffcc00", 0, 48);
	box("#000", 14, 38);
	box("#ffcc00", 24, 30);
};

const drawPicture = async (town: string, line: string) => {
	await document.fonts.ready;
	const element = h("canvas", { width: SIZE, height: SIZE });
	const canvas = element.getContext("2d");
	if (!canvas) {
		return null;
	}

	canvas.fillStyle = ROAD;
	canvas.fillRect(0, 0, SIZE, SIZE);
	drawSkyline(canvas, town);
	drawSign(canvas);

	canvas.textAlign = "center";
	const write = (text: string, y: number, font: string, color: string) => {
		canvas.fillStyle = color;
		canvas.font = font;
		canvas.fillText(t(text), SIZE / 2, y, 820);
	};
	write(town, 660, "600 170px Barlow", "#000");
	write(line, 775, "600 58px 'Baloo Da 2'", "#000");
	write("আমি জার্মান শিখছি!", 130, "700 72px 'Baloo Da 2'", "#fff");
	write("জার্মান শিখি: বাংলায় জার্মান A1", 945, "600 46px 'Baloo Da 2'", "#fff");
	write(
		config.site_url.replace("https://", ""),
		1015,
		"600 40px Barlow",
		"#fff",
	);

	return new Promise<Blob | null>((done) => {
		element.toBlob(done, "image/png");
	});
};

const download = (file: File) => {
	const address = URL.createObjectURL(file);
	h("a", { href: address, download: file.name }).click();
	setTimeout(() => URL.revokeObjectURL(address), 10000);
};

/** A town sign as a picture to share, made on the phone. Where sharing files isn't possible, it's downloaded. */
export const shareSign = async (town: string, line: string) => {
	const picture = await drawPicture(town, line);
	if (!picture) {
		return;
	}
	const file = new File([picture], "german-shikhi.png", { type: "image/png" });
	if (!navigator.canShare?.({ files: [file] })) {
		download(file);
		return;
	}
	try {
		await navigator.share({
			files: [file],
			text: t`${town} পার! জার্মান শিখছি বাংলায়: ${config.site_url}`,
		});
	} catch {
		// closed the share sheet
	}
};
