import app from "./app";
import config from "./app/config";
import { prisma } from "./app/lib/prisma";
import { PaymentService } from "./app/module/payment/payment.service";
import { MINUTE } from "./app/utils/date";
import { ticketUtils } from "./app/utils/ticket";

const main = async () => {
	try {
		await prisma.$connect();
		console.log("Connected to the database successfully.");

		console.log(
			`Tickets are signed for VITE_TICKET_PUBLIC_KEY=${await ticketUtils.getPublicKey()}`,
		);

		if (config.bkash_base_url) {
			setInterval(PaymentService.settleOpenPayments, 15 * MINUTE);
		}

		app.listen(config.port, () => {
			console.log(`Server is running on port ${config.port}`);
		});
	} catch (error) {
		console.error("Error starting the server:", error);
		await prisma.$disconnect();
		process.exit(1);
	}
};

main();
