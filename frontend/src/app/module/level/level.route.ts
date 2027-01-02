import type { TRoutes } from "../../lib/router.interface";
import { TicketService } from "../ticket/ticket.service";
import { LevelPage } from "./level.page";

export const LevelRoutes: TRoutes = {
	level: {
		render: LevelPage.renderLevel,
		guard: TicketService.guardPage,
		menu: "today",
	},
};
