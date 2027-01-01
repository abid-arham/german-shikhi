export interface IConfig {
	site_url: string;
	api_url: string;
	/** Off means that nothing is for sale and the whole course is open. */
	is_selling: boolean;
	ticket_public_key: string;
	/** What a Robi or Cirkle number pays a day, taxes included. It must match the price approved in bdapps. */
	daily_price: number;
	/** The invitation to the learners' WhatsApp group. While it's empty, the welcome page says the group comes later. */
	whatsapp_url: string;
	/** The line at the bottom of the welcome and plan pages. */
	footer: string;
}
