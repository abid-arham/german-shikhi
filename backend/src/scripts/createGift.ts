// Prints a link that opens the course for some days: npm run ticket:gift -- 30
import config from "../app/config";
import { DAY } from "../app/utils/date";
import { ticketUtils } from "../app/utils/ticket";

const MOST_DAYS = 400;

const main = async () => {
	const days = Number(process.argv[2]);
	if (!(days > 0 && days <= MOST_DAYS)) {
		throw new Error(`Say for how many days, from 1 to ${MOST_DAYS}`);
	}
	const ticket = await ticketUtils.signTicket({
		until: Date.now() + days * DAY,
		gift: true,
	});
	console.log(`${config.frontend_url}#ticket=${ticket}`);
};

main();
