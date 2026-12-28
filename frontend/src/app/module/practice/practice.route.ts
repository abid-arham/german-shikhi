import type { TRoutes } from "../../lib/router.interface";
import { PracticePage } from "./practice.page";

export const PracticeRoutes: TRoutes = {
	practice: { render: PracticePage.renderPractice },
};
