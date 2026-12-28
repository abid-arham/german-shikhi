/** A new pair of keys: the private one signs tickets, the public one lets the frontend check them. */
export const createTicketKeys = async () => {
	const { privateKey, publicKey } = await crypto.subtle.generateKey(
		{ name: "ECDSA", namedCurve: "P-256" },
		true,
		["sign", "verify"],
	);
	const secret = await crypto.subtle.exportKey("pkcs8", privateKey);
	const open = await crypto.subtle.exportKey("raw", publicKey);
	return {
		privateKey: Buffer.from(secret).toString("base64url"),
		publicKey: Buffer.from(open).toString("base64url"),
	};
};
