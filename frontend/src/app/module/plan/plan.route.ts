import type { TRoutes } from "../../lib/router.interface";
import { PlanPage } from "./plan.page";

export const PlanRoutes: TRoutes = {
	plan: { render: PlanPage.showPlan },
	pay: { render: PlanPage.showPlan, menu: "plan" },
};
