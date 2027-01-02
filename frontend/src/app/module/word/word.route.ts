import type { TRoutes } from "../../lib/router.interface";
import { TicketService } from "../ticket/ticket.service";
import { WordPage } from "./word.page";

export const WordRoutes: TRoutes = {
	words: { render: WordPage.renderWords, guard: TicketService.guardPage },
};
