import type { ITicket } from "../module/ticket/ticket.interface";

const KEY_TYPE = { name: "ECDSA", namedCurve: "P-256" };
const SIGNATURE = { name: "ECDSA", hash: "SHA-256" };

const fromBase64Url = (text: string) =>
	Uint8Array.from(atob(text.replace(/-/g, "+").replace(/_/g, "/")), (letter) =>
		letter.charCodeAt(0),
	);

/** What's in a ticket, or null if we didn't sign it. It may have run out: check `until`. */
export const readTicket = async (
	text: string | undefined,
	publicKey: string,
): Promise<ITicket | null> => {
	if (!text || !publicKey) {
		return null;
	}
	try {
		const [body, signature] = text.split(".");
		const key = await crypto.subtle.importKey(
			"raw",
			fromBase64Url(publicKey),
			KEY_TYPE,
			false,
			["verify"],
		);
		const isOurs = await crypto.subtle.verify(
			SIGNATURE,
			key,
			fromBase64Url(signature),
			new TextEncoder().encode(body),
		);
		return isOurs
			? (JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as ITicket)
			: null;
	} catch {
		return null; // not a ticket at all
	}
};
