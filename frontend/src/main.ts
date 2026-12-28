import { createApp } from "./app";
import { listenForInstall } from "./app/lib/install";
import { startRouter } from "./app/lib/router";
import { startShortcuts } from "./app/lib/shortcuts";
import { SubscriptionService } from "./app/module/subscription/subscription.service";
import { TicketService } from "./app/module/ticket/ticket.service";
import "./style.css";

const main = async () => {
	listenForInstall();
	createApp();
	startShortcuts();
	await TicketService.loadTicket();
	startRouter();
	SubscriptionService.refreshDaily();

	if (import.meta.env.PROD && "serviceWorker" in navigator) {
		// Without it the course still works online.
		navigator.serviceWorker.register("sw.js").catch(() => {});
	}
};

main();
