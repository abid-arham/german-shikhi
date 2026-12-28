import type { TRoutes } from "../../lib/router.interface";
import { isNewLearner } from "../../lib/store";
import { LandingPage } from "../landing/landing.page";
import { JourneyPage } from "./journey.page";

export const JourneyRoutes: TRoutes = {
	today: {
		// Someone who hasn't started yet gets the landing page.
		render: () =>
			isNewLearner() ? LandingPage.renderLanding() : JourneyPage.renderToday(),
	},
};
