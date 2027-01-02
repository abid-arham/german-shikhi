import type { TRoutes } from "../../lib/router.interface";
import { TicketService } from "../ticket/ticket.service";
import { PracticePage } from "./practice.page";

export const PracticeRoutes: TRoutes = {
	practice: {
		render: PracticePage.renderPractice,
		guard: TicketService.guardPage,
	},
};
