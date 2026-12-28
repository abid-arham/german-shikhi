import type { TRoutes } from "../../lib/router.interface";
import { TicketPage } from "./ticket.page";

export const TicketRoutes: TRoutes = {
	ticket: { render: TicketPage.renderTicketLink },
};
