import type { TRoutes } from "../../lib/router.interface";
import { TicketService } from "../ticket/ticket.service";
import { SoundPage } from "./sound.page";

export const SoundRoutes: TRoutes = {
	sounds: {
		render: SoundPage.renderSounds,
		guard: TicketService.needsTicket,
		menu: "practice",
	},
};
