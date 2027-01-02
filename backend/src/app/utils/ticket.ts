import config from "../config";

/** What's inside a ticket. The frontend checks its signature, so a paid course also opens without internet. */
export interface ITicket {
	/** When it ends, in milliseconds. */
	until: number;
	/** Our subscriber id, for a Robi or Cirkle subscription. */
	sub?: string;
	/** The login it was made for. The test number has none, since its devices aren't limited. */
	device?: string;
	/** Set on a gift. */
	gift?: boolean;
}

interface ISigningKey {
	privateKey: CryptoKey;
	/** The half that the frontend has. */
	publicKey: string;
}

const KEY_TYPE = { name: "ECDSA", namedCurve: "P-256" };
const SIGNATURE = { name: "ECDSA", hash: "SHA-256" };

const toBase64Url = (bytes: ArrayBuffer | Uint8Array) =>
	Buffer.from(bytes as Uint8Array).toString("base64url");

const fromBase64Url = (text: string) =>
	new Uint8Array(Buffer.from(text, "base64url"));

const toPublicKey = ({ x = "", y = "" }: JsonWebKey) =>
	toBase64Url(new Uint8Array([4, ...fromBase64Url(x), ...fromBase64Url(y)]));

const openSigningKey = async (secret: string): Promise<ISigningKey> => {
	const privateKey = await crypto.subtle.importKey(
		"pkcs8",
		fromBase64Url(secret),
		KEY_TYPE,
		true,
		["sign"],
	);
	return {
		privateKey,
		publicKey: toPublicKey(await crypto.subtle.exportKey("jwk", privateKey)),
	};
};

let signingKey: Promise<ISigningKey> | undefined;

const getSigningKey = () => {
	signingKey ??= openSigningKey(config.ticket_private_key);
	return signingKey;
};

const getPublicKey = async () => (await getSigningKey()).publicKey;

const signTicket = async (ticket: ITicket) => {
	const { privateKey } = await getSigningKey();
	const body = toBase64Url(new TextEncoder().encode(JSON.stringify(ticket)));
	const signature = await crypto.subtle.sign(
		SIGNATURE,
		privateKey,
		new TextEncoder().encode(body),
	);
	return `${body}.${toBase64Url(signature)}`;
};

/** What's in a ticket, or null if we didn't sign it. It may have ended: check `until`. */
const readTicket = async (
	text: string | undefined,
): Promise<ITicket | null> => {
	const [body, signature] = text?.split(".") ?? [];
	if (!body || !signature) {
		return null;
	}
	try {
		const key = await crypto.subtle.importKey(
			"raw",
			fromBase64Url(await getPublicKey()),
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
		return null;
	}
};

export const ticketUtils = { getPublicKey, signTicket, readTicket };
