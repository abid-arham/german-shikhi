import { showReward } from "../../components/progress";
import { t } from "../../language/language";
import { leave, leaveAndStart } from "../../lib/router";
import { button } from "../../utils/dom";
import { formatNumber } from "../../utils/format";
import { STARS } from "../lesson/lesson.constant";
import { GAMES } from "./game.data";
import type { IGameResult, TGameId } from "./game.interface";
import { GameService } from "./game.service";

const showGameOver = (
	game: TGameId,
	{ right, total, counts = true, restart, extra }: IGameResult,
) => {
	const best = GameService.getBest(game);
	const bestText = () => {
		if (!counts) {
			return "এবার ঘড়ি চালিয়ে দেখুন!";
		}
		return GameService.keepBest(game, right)
			? "আপনার নতুন সেরা!"
			: t`আপনার সেরা: ${formatNumber(best)}`;
	};
	showReward({
		stars: right * STARS.correct,
		title: total
			? t`${formatNumber(right)}/${formatNumber(total)} ঠিক`
			: t`${formatNumber(right)}টি ঠিক!`,
		picture: GAMES[game].icon,
		lines: [bestText(), extra],
		buttons: [
			button("আবার খেলুন", () => leaveAndStart(restart), {
				className: "main",
				pic: "play",
			}),
			button("আজ এটুকুই", leave, { className: "soft" }),
		],
	});
};

export const GameResult = { showGameOver };
