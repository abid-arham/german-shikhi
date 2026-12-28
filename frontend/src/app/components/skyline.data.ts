// The skyline of every town as one SVG path, 400 wide and 120 high, standing on the bottom edge. Drawn from simple shapes.
// Overlapping shapes are filled; HOLES are cut out in the background colour.
const box = (x: number, w: number, h: number, y = 120) =>
	`M${x} ${y}v${-h}h${w}v${h}z`;

const roof = (x: number, w: number, h: number, top: number, y = 120) =>
	`M${x} ${y}v${-h}l${w / 2} ${-top}l${w / 2} ${top}v${h}z`; // a gable, or a spire when `top` is tall

const dome = (x: number, w: number, h: number, y = 120) =>
	`M${x} ${y}v${-h}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h}z`;

const ball = (x: number, y: number, r: number) =>
	`M${x - r} ${y}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0z`;

const step = (x: number, w: number, h: number) =>
	box(x, w, h) +
	box(x + w / 6, (w * 2) / 3, h + 6) +
	box(x + w / 3, w / 3, h + 12); // a stepped gable

const row = (
	n: number,
	x: number,
	dx: number,
	f: (at: number, i: number) => string,
) => Array.from({ length: n }, (_, i) => f(x + i * dx, i)).join("");

const houses = (x: number, n: number, w = 16) =>
	row(n, x, w, (at, i) => roof(at, w, 14 + ((i * 7) % 11), 8 + ((i * 5) % 5)));

type TSkyline = [shapes: string, holes: string];

/** Every town in the order of the route, then Berlin. */
export const SKYLINES: Record<string, TSkyline> = {
	Frankfurt: [
		houses(0, 5) +
			step(84, 24, 22) +
			step(108, 24, 26) +
			box(150, 22, 78) +
			box(158, 2, 98) +
			box(178, 26, 88) +
			box(190, 2, 116) +
			box(200, 2, 108) +
			roof(214, 24, 72, 28) +
			box(246, 20, 62) +
			box(272, 22, 82) +
			dome(300, 18, 58) +
			houses(326, 5),
		row(4, 0, 9, (d) => box(182, 18, 2, 100 - d * 1.6)) +
			row(3, 0, 9, (d) => box(276, 14, 2, 96 - d * 1.6)),
	],
	Mainz: [
		houses(0, 7) +
			box(130, 150, 36) +
			roof(130, 150, 36, 12) +
			roof(128, 16, 54, 22) +
			roof(148, 16, 54, 22) +
			dome(152, 34, 46) +
			box(226, 34, 66) +
			dome(226, 34, 66) +
			roof(236, 14, 80, 26) +
			roof(266, 14, 52, 20) +
			houses(288, 7),
		row(5, 176, 10, (x) => dome(x, 5, 12, 112)),
	],
	Koblenz: [
		`M0 120V86L40 70L120 52L190 60L236 92L250 120z` +
			box(56, 90, 14, 66) +
			box(64, 14, 24, 66) +
			box(120, 16, 26, 60) +
			box(92, 20, 20, 58) +
			box(292, 60, 10) +
			box(302, 40, 26) +
			box(310, 24, 44) +
			`M314 76l4-14h4l2-10h4l1 10l7 2l3 12z` +
			ball(325, 51, 3) +
			houses(362, 3, 13),
		row(5, 70, 15, (x) => box(x, 4, 6, 62)),
	],
	Bonn: [
		houses(0, 5) +
			box(92, 74, 34) +
			roof(92, 74, 34, 12) +
			roof(118, 22, 58, 46) +
			roof(94, 10, 48, 24) +
			roof(154, 10, 48, 24) +
			houses(178, 5) +
			`M280 120V30q14-14 30-10V120z` +
			`M314 120V16q14 0 22 14V120z` +
			houses(344, 4, 15),
		row(
			8,
			0,
			1,
			(i) => box(284, 22, 1.6, 48 + i * 9) + box(318, 14, 1.6, 48 + i * 9),
		) + dome(124, 10, 12, 114),
	],
	Köln: [
		houses(0, 5) +
			box(104, 86, 40) +
			roof(150, 40, 40, 14) +
			roof(104, 22, 66, 50) +
			roof(130, 22, 66, 50) +
			roof(168, 6, 50, 20) +
			roof(100, 5, 50, 16) +
			roof(152, 5, 50, 16) +
			row(3, 206, 62, (x) => `M${x} 104a31 30 0 0 1 62 0z`) +
			box(200, 200, 14, 118) +
			box(204, 6, 40) +
			box(388, 8, 40),
		row(3, 213, 62, (x) => `M${x} 104a24 23 0 0 1 48 0z`) +
			dome(110, 10, 18, 92) +
			dome(136, 10, 18, 92),
	],
	Düsseldorf: [
		houses(0, 6) +
			`M150 120L154 40H160L164 120z` +
			`M143 40l4-14h20l4 14l-6 6h-16z` +
			box(156, 2, 104) +
			`M190 120L196 66L214 60L220 120z` +
			`M218 120L214 78L236 70L242 120z` +
			`M240 120L248 56L268 62L266 120z` +
			houses(280, 7),
		row(
			4,
			0,
			1,
			(i) =>
				box(200, 5, 6, 78 + i * 11) +
				box(209, 4, 6, 78 + i * 11) +
				box(252, 5, 6, 76 + i * 11) +
				box(260, 4, 6, 76 + i * 11) +
				box(223, 5, 5, 86 + i * 10),
		) + box(148, 18, 2, 36),
	],
	Dortmund: [
		houses(0, 5) +
			box(92, 60, 40) +
			box(100, 44, 58) +
			box(108, 28, 72) +
			`M106 50V18h10v13a6 6 0 0 0 12 0V18h10v32z` +
			box(186, 160, 34) +
			`M182 90L196 74H336L350 90z` +
			row(
				4,
				196,
				44,
				(x) => `M${x} 120L${x + 3} 50h4L${x + 10} 120z${box(x - 2, 14, 4, 54)}`,
			) +
			houses(358, 3, 14),
		row(9, 192, 17, (x) => box(x, 9, 5, 104)) +
			box(104, 36, 2, 66) +
			box(96, 52, 2, 84),
	],
	Bremen: [
		houses(0, 4) +
			roof(76, 24, 62, 38) +
			roof(112, 24, 62, 38) +
			box(84, 90, 40) +
			roof(140, 36, 40, 14) +
			box(192, 96, 34) +
			roof(192, 96, 34, 16) +
			step(198, 22, 38) +
			step(229, 24, 42) +
			step(262, 22, 38) +
			houses(300, 6, 17),
		row(7, 199, 12.6, (x) => dome(x, 7, 9, 118)) +
			dome(83, 10, 14, 90) +
			dome(119, 10, 14, 90),
	],
	Hamburg: [
		houses(0, 3) +
			box(60, 46, 34) +
			roof(60, 46, 34, 10) +
			box(74, 18, 66) +
			dome(72, 22, 66) +
			box(78, 10, 86) +
			roof(78, 10, 86, 24) +
			`M130 120V58L136 40Q148 60 160 36Q174 62 188 34Q202 58 214 28L220 58V120z` +
			`M250 120V44h-14v-5h62v5h-38v76z` +
			`M254 40l5-18l20 18z` +
			`M306 120l-8-16h84l-12 16z` +
			box(322, 40, 10, 104) +
			box(330, 9, 24, 104) +
			box(346, 9, 24, 104),
		box(130, 90, 2, 82) +
			row(8, 136, 10.5, (x) => box(x, 5, 6, 70)) +
			row(8, 136, 10.5, (x) => box(x, 5, 6, 98)),
	],
	Hannover: [
		houses(0, 5) +
			box(100, 180, 34) +
			roof(100, 34, 40, 18) +
			roof(246, 34, 40, 18) +
			box(160, 60, 56) +
			roof(150, 12, 50, 18) +
			roof(218, 12, 50, 18) +
			dome(166, 48, 60) +
			box(184, 12, 92) +
			dome(184, 12, 92) +
			box(189, 2, 112) +
			houses(296, 6, 17),
		row(4, 108, 13, (x) => dome(x, 6, 12, 112)) +
			row(4, 224, 13, (x) => dome(x, 6, 12, 112)) +
			row(4, 166, 13, (x) => dome(x, 7, 14, 92)),
	],
	Leipzig: [
		houses(0, 5) +
			`M96 120V30Q108 22 126 12V120z` +
			box(128, 3, 118) +
			houses(140, 3) +
			`M206 120L212 92H222L226 60H234V44Q234 26 253 26Q272 26 272 44V60H280L284 92H294L300 120z` +
			houses(308, 6),
		row(8, 0, 1, (i) => box(100, 22, 1.6, 44 + i * 9)) +
			dome(246, 14, 18, 112) +
			row(4, 237, 9, (x) => box(x, 4, 12, 60)),
	],
	Potsdam: [
		houses(0, 4) +
			box(80, 66, 40) +
			`M76 80H150L113 66z` +
			box(94, 38, 56) +
			dome(94, 38, 58) +
			box(109, 8, 86) +
			dome(109, 8, 86) +
			box(112, 2, 104) +
			`M190 120L196 64H216L222 120z` +
			dome(194, 24, 56) +
			`M205 62l-28-26l3-3l28 26z` +
			`M207 62l28-26l-3-3l-28 26z` +
			`M205 58l-28 26l3 3l28-26z` +
			`M207 58l28 26l-3 3l-28-26z` +
			box(256, 130, 24) +
			dome(306, 30, 24) +
			box(250, 142, 6),
		row(4, 262, 11, (x) => dome(x, 6, 12, 116)) +
			row(4, 342, 11, (x) => dome(x, 6, 12, 116)) +
			row(5, 84, 12, (x) => box(x, 6, 24, 114)),
	],
	Berlin: [
		houses(0, 3) +
			box(64, 7, 70) +
			`M64 60L66 0h2L71 60z` +
			ball(67.5, 44, 9) +
			box(98, 26, 30) +
			houses(82, 1) +
			box(130, 128, 12, 62) +
			box(150, 88, 10, 52) +
			row(6, 134, 22, (x) => box(x, 10, 60)) +
			box(128, 132, 4) +
			`M178 42q2-10 8-10l2-6h4l2 6q8 0 12 10z` +
			ball(190, 24, 3) +
			box(276, 100, 34) +
			box(276, 100, 6, 86) +
			box(272, 14, 44) +
			box(366, 14, 44) +
			`M306 80a20 20 0 0 1 40 0z` +
			`M308 86l18-12l18 12z` +
			houses(384, 1),
		row(5, 290, 15, (x) => box(x, 6, 20, 114)) +
			row(
				3,
				0,
				1,
				(i) => `M${311 + i * 11} 78q4-10 ${4 - i * 4 + 4}-14l1 0q-3 6-1 14z`,
			),
	],
};
