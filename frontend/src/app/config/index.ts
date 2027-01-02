import type { IConfig } from "./config.interface";

const env: Partial<ImportMetaEnv> = import.meta.env ?? {}; // not set in the tests

const config: IConfig = {
	site_url: "https://germanshikhi.anyosys.com/",
	// The published sites use the live server. npm run dev has none, unless it's set.
	api_url: env.VITE_API_URL || (env.PROD ? "https://api.anyosys.com" : ""),
	is_sign_up_open: env.VITE_PAY_WAYS === "bdapps",
	// The live server's own. It shows this key at its address, and a new signing key there needs a change here.
	ticket_public_key:
		env.VITE_TICKET_PUBLIC_KEY ||
		"BB7HPnnzu8AllPq9EdBussUw54f1GUsBChtIj1bQVil7c8HSdeaOZwtmifRiV5lHoqfnprf5yEu44fk6FdhvqCg",
	daily_price: 5.56,
	whatsapp_url: env.VITE_WHATSAPP_URL ?? "",
	footer: "Development Partner: Antimatter Labs",
};

export default config;
