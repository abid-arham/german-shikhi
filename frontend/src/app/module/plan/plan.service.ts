import config from "../../config";
import { MOCK_EXAM_DAYS } from "../journey/journey.constant";
import type { ICostEstimate } from "./plan.interface";

/** What finishing the course costs at this many lessons a day. */
const estimateCost = (
	lessonsLeft: number,
	lessonsPerDay: number,
): ICostEstimate => {
	const days = Math.ceil(lessonsLeft / lessonsPerDay) + MOCK_EXAM_DAYS;
	return { days, price: Math.round(days * config.daily_price) };
};

export const PlanService = { estimateCost };
