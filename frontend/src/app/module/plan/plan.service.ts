import config from "../../config";
import { MOCK_EXAM_DAYS } from "../journey/journey.constant";
import type { ICostEstimate } from "./plan.interface";

/** What finishing the course costs with each way to pay, at this many lessons a day. */
const estimateCost = (
	lessonsLeft: number,
	lessonsPerDay: number,
): ICostEstimate => {
	const days = Math.ceil(lessonsLeft / lessonsPerDay) + MOCK_EXAM_DAYS;
	const tickets = Math.ceil(days / config.ticket_days);
	return {
		days,
		daily: Math.round(days * config.daily_price),
		tickets,
		once: tickets * config.ticket_price,
	};
};

export const PlanService = { estimateCost };
