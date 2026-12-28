export type TPayWay = "bkash" | "bdapps";

export interface IConfig {
	site_url: string;
	api_url: string;
	/** Empty means that nothing is for sale and the whole course is open. */
	pay_ways: TPayWay[];
	ticket_public_key: string;
	/** One bKash payment, in taka, and the days it buys. */
	ticket_price: number;
	ticket_days: number;
	/** What a Robi or Cirkle number pays a day, taxes included. It must match the price approved in bdapps. */
	daily_price: number;
	/** The line at the bottom of the welcome and plan pages. */
	footer: string;
}
