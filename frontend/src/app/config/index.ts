import type { IConfig } from "./config.interface";

const env: Partial<ImportMetaEnv> = import.meta.env ?? {}; // not set in the tests

const config: IConfig = {
	site_url: "https://germanshikhi.anyosys.com/",
	api_url: env.VITE_API_URL ?? "",
	is_sign_up_open: env.VITE_PAY_WAYS === "bdapps",
	ticket_public_key:
		env.VITE_TICKET_PUBLIC_KEY ||
		"BC9h43dxTzG582s5lQkvKiKuQcCBW6V0AKPt38dvFV1MJ2dTQ3viqUcBBlr7stvSlg1TGE-4-Jvb6oKOMh5BJlg",
	daily_price: 5.56,
	whatsapp_url: env.VITE_WHATSAPP_URL ?? "",
	footer: "Development Partner: Antimatter Labs",
};

export default config;
