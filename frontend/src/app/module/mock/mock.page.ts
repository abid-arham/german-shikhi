import { sign } from "../../components/sign";
import { go, goHome } from "../../lib/router";
import { show } from "../../lib/screen";
import { save, state } from "../../lib/store";
import { button, h } from "../../utils/dom";
import { toBangla } from "../../utils/format";
import { PlatformPage } from "../platform/platform.page";
import { PAPERS } from "./mock.data";
import type { IMockSitting, TMockPaper } from "./mock.interface";
import { MockMarkingPage } from "./mock.marking.page";
import { MockPaperPage } from "./mock.paper.page";
import { MockResultPage } from "./mock.result.page";
import { MockService } from "./mock.service";

const MINUTE = 60000;

const startPart = (sitting: IMockSitting, minutes: number) => {
	state.mock = Object.assign(sitting, {
		late: false,
		endsAt: Date.now() + minutes * MINUTE,
	});
	save();
	go("#mock");
};

/** What the next part is, before its clock starts. */
const showPartIntro = (sitting: IMockSitting, paper: TMockPaper) => {
	const { name, bn, icon, minutes, about } = paper[sitting.part];
	show(
		h(
			"header",
			{ className: "top" },
			button("যাত্রাপথ", goHome, { className: "plain", pic: "back" }),
		),
		sign(
			"Berlin",
			`মক পরীক্ষা ${toBangla(sitting.paper + 1)} · অংশ ${toBangla(sitting.part + 1)}/${toBangla(paper.length)}`,
		),
		sitting.late
			? h("p", {
					className: "note",
					textContent: "আগের অংশের সময় শেষ, তাই উত্তরগুলো জমা হয়ে গেছে।",
				})
			: null,
		h("div", { className: "pic", textContent: icon }),
		h("h1", { className: "center", textContent: `${bn} (${name})` }),
		h("p", {
			className: "bn",
			textContent: `${toBangla(minutes)} মিনিট, ২৫ পয়েন্ট`,
		}),
		h("p", { className: "hint", textContent: about }),
		h("p", {
			className: "hint",
			textContent: sitting.part
				? "এখানে বিরতি নিতে পারেন। শুরু করলে ঘড়ি আর থামবে না।"
				: `মোট ৪টি অংশ, ১০০ পয়েন্ট। পাস করতে ${toBangla(MockService.PASS_POINTS)} লাগবে। শুরু করলে ঘড়ি আর থামবে না।`,
		}),
		h(
			"div",
			{ className: "end" },
			button("শুরু করুন", () => startPart(sitting, minutes), {
				className: "main",
			}),
		),
	);
};

/** The mock exam, wherever the learner is in it. */
const renderMock = () => {
	const sitting = MockService.getSitting();
	const paper = PAPERS[sitting.paper];
	PlatformPage.showExamPlatform(paper, sitting.part);
	if (sitting.part === paper.length) {
		MockResultPage.showResult(sitting, paper);
	} else if (sitting.marking) {
		MockMarkingPage.showMarking(sitting, paper);
	} else if (sitting.endsAt) {
		MockPaperPage.showPaper(sitting, paper);
	} else {
		showPartIntro(sitting, paper);
	}
};

export const MockPage = { renderMock };
