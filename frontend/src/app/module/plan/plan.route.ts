import type { TRoutes } from "../../lib/router.interface";
import { PlanPage } from "./plan.page";

export const PlanRoutes: TRoutes = {
	plan: { render: PlanPage.renderPlan },
	pay: { render: PlanPage.renderPayment, menu: "plan" },
};
