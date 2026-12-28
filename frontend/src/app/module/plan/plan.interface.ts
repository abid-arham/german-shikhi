/** What the rest of the course costs, in taka. */
export interface ICostEstimate {
	/** Until the course is finished, with time for mock exams. */
	days: number;
	/** From a Robi or Cirkle balance, day by day. */
	daily: number;
	/** How many bKash tickets cover these days, and their price together. */
	tickets: number;
	once: number;
}
