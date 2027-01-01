interface ImportMetaEnv {
	readonly VITE_API_URL?: string;
	readonly VITE_PAY_WAYS?: string;
	readonly VITE_TICKET_PUBLIC_KEY?: string;
	readonly VITE_WHATSAPP_URL?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

/** Chrome's offer to put the site on the home screen. Not in TypeScript's own DOM types. */
interface BeforeInstallPromptEvent extends Event {
	prompt: () => Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface WindowEventMap {
	beforeinstallprompt: BeforeInstallPromptEvent;
}

interface Navigator {
	readonly connection?: { readonly saveData?: boolean };
}
