import type { TRoutes } from "../../lib/router.interface";
import { TicketService } from "../ticket/ticket.service";
import { MockPage } from "./mock.page";

export const MockRoutes: TRoutes = {
	mock: {
		render: MockPage.renderMock,
		guard: TicketService.guardPage,
		busy: true,
	},
};
