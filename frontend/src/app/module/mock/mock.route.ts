import type { TRoutes } from "../../lib/router.interface";
import { state } from "../../lib/store";
import { TicketService } from "../ticket/ticket.service";
import { MockPage } from "./mock.page";

export const MockRoutes: TRoutes = {
	mock: {
		render: MockPage.renderMock,
		guard: () => !state.mock && TicketService.needsTicket(), // an exam that has begun can be finished
		busy: true,
	},
};
