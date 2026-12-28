import type { TRoutes } from "../../lib/router.interface";
import { LevelPage } from "./level.page";

export const LevelRoutes: TRoutes = {
	level: { render: LevelPage.renderLevel, menu: "today" },
};
