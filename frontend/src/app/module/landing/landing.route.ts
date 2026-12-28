import type { TRoutes } from "../../lib/router.interface";
import { LandingPage } from "./landing.page";

export const LandingRoutes: TRoutes = {
	"": { render: LandingPage.renderLanding },
	welcome: { render: LandingPage.renderLanding },
};
