export interface IConfig {
	site_url: string;
	/** Empty: there is no server to ask, so nobody can sign up. */
	api_url: string;
	/** Until bdapps' login is on the server, the sign-up says that it opens soon. Only the server's test number gets in. */
	is_sign_up_open: boolean;
	ticket_public_key: string;
	/** What a Robi or Cirkle number pays a day, taxes included. It must match the price approved in bdapps. */
	daily_price: number;
	/** The invitation to the learners' WhatsApp group. While it's empty, the welcome page says the group comes later. */
	whatsapp_url: string;
	/** The line at the bottom of the welcome and plan pages. */
	footer: string;
}
