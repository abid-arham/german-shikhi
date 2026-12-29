/** What the rest of the course costs. */
export interface ICostEstimate {
	/** Until the course is finished, with time for mock exams. */
	days: number;
	/** In taka, from a Robi or Cirkle balance, day by day. */
	price: number;
}
