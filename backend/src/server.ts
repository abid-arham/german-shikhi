import app from "./app";
import config from "./app/config";
import { prisma } from "./app/lib/prisma";
import { ticketUtils } from "./app/utils/ticket";

const main = async () => {
	try {
		await prisma.$connect();
		console.log("Connected to the database successfully.");

		console.log(
			`Tickets are signed for VITE_TICKET_PUBLIC_KEY=${await ticketUtils.getPublicKey()}`,
		);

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
