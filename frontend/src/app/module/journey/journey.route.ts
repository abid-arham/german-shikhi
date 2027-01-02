import type { TRoutes } from "../../lib/router.interface";
import { LandingPage } from "../landing/landing.page";
import { TicketService } from "../ticket/ticket.service";
import { JourneyPage } from "./journey.page";

export const JourneyRoutes: TRoutes = {
	today: {
		// Members whose ticket has run out renew it first. Visitors get the landing page.
		guard: () => TicketService.isMember() && TicketService.guardPage(),
		render: () =>
			TicketService.isPaid()
				? JourneyPage.renderToday()
				: LandingPage.renderLanding(),
	},
};
