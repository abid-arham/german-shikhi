import type { IConfig, TPayWay } from "./config.interface";

const env: Partial<ImportMetaEnv> = import.meta.env ?? {}; // not set in the tests

const isPayWay = (way: string): way is TPayWay =>
	way === "bkash" || way === "bdapps";

const config: IConfig = {
	site_url: "https://abid-arham.github.io/german-shikhi/",
	api_url: env.VITE_API_URL ?? "",
	pay_ways: (env.VITE_PAY_WAYS ?? "").split(",").filter(isPayWay),
	ticket_public_key:
		env.VITE_TICKET_PUBLIC_KEY ||
		"BC9h43dxTzG582s5lQkvKiKuQcCBW6V0AKPt38dvFV1MJ2dTQ3viqUcBBlr7stvSlg1TGE-4-Jvb6oKOMh5BJlg",
	ticket_price: 150,
	ticket_days: 30,
	daily_price: 5.56,
	credits:
		"Voices: Thorsten-Voice (CC0) with Piper; VCTK speaker p229 (CC BY 4.0) with Kyutai Pocket TTS (CC BY 4.0). Fonts: Baloo Da 2, Barlow (OFL).",
};

export default config;
