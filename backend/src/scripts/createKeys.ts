// Makes the keys that sign tickets. Needed once: npm run ticket:keys
import { createTicketKeys } from "../app/utils/ticketKeys";

const main = async () => {
	const { privateKey, publicKey } = await createTicketKeys();
	console.log("Keep this one secret, in backend/.env:");
	console.log(`TICKET_PRIVATE_KEY=${privateKey}\n`);
	console.log("This one goes into frontend/.env:");
	console.log(`VITE_TICKET_PUBLIC_KEY=${publicKey}`);
};

main();
