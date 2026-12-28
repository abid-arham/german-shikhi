import type { TRoutes } from "../../lib/router.interface";
import { TicketService } from "../ticket/ticket.service";
import { GrammarPage } from "./grammar.page";

export const GrammarRoutes: TRoutes = {
	grammar: {
		render: GrammarPage.renderGrammar,
		guard: TicketService.needsTicket,
		menu: "practice",
	},
};
