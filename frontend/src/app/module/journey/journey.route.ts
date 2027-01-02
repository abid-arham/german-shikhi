import type { TRoutes } from "../../lib/router.interface";
import { isNewLearner } from "../../lib/store";
import { LandingPage } from "../landing/landing.page";
import { TicketService } from "../ticket/ticket.service";
import { JourneyPage } from "./journey.page";

export const JourneyRoutes: TRoutes = {
	today: {
		// Members whose ticket has run out renew it first. Visitors, and members who haven't started yet, get the landing page.
		guard: () => TicketService.isMember() && TicketService.guardPage(),
		render: () =>
			isNewLearner() || !TicketService.isPaid()
				? LandingPage.renderLanding()
				: JourneyPage.renderToday(),
	},
};
