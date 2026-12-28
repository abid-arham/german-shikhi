import type { TRoutes } from "../../lib/router.interface";
import { WordPage } from "./word.page";

export const WordRoutes: TRoutes = {
	words: { render: WordPage.renderWords },
};
