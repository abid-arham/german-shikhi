import httpStatus from "http-status";
import config from "../config";
import { AppError } from "../utils/AppError";
import { fromNow, MINUTE } from "../utils/date";
import { postJson } from "../utils/postJson";
import type {
	IBkashCreateAnswer,
	IBkashCreatePayload,
	IBkashPaymentAnswer,
	IBkashTokenAnswer,
} from "./bkash.interface";
import { cache } from "./cache";

const TOKEN_KEY = "bkash:idToken";
const COOLDOWN_KEY = "bkash:cooldown";

/** bKash blocks an app for an hour after more than two sign-ins an hour, so a refused one isn't repeated at once. */
const COOLDOWN = 30 * MINUTE;

const signIn = async () => {
	if (await cache.get(COOLDOWN_KEY)) {
		throw new AppError(
			httpStatus.SERVICE_UNAVAILABLE,
			"busy",
			"Waiting before the next bKash sign-in",
		);
	}
	await cache.set(COOLDOWN_KEY, "1", fromNow(COOLDOWN));

	const answer = await postJson<IBkashTokenAnswer>(
		`${config.bkash_base_url}/auth/grant-token`,
		{ app_key: config.bkash_app_key, app_secret: config.bkash_app_secret },
		{ username: config.bkash_username, password: config.bkash_password },
	);
	if (!answer.id_token) {
		throw new Error(
			`bKash sign-in refused: ${answer.statusCode} ${answer.statusMessage}`,
		);
	}
	const seconds = (Number(answer.expires_in) || 3600) - 300;
	await cache.set(TOKEN_KEY, answer.id_token, fromNow(seconds * 1000));
	return answer.id_token;
};

let signingIn: Promise<string> | undefined;

/** The kept sign-in, or a new one. Calls at the same time share it. */
export const getBkashToken = async () => {
	const token = await cache.get(TOKEN_KEY);
	if (token) {
		return token;
	}
	signingIn ??= signIn().finally(() => {
		signingIn = undefined;
	});
	return signingIn;
};

const callBkash = async <T>(path: string, payload: object) =>
	postJson<T>(`${config.bkash_base_url}${path}`, payload, {
		// bKash's samples send the token as it is, its tables say "Bearer token".
		// If the sandbox refuses it, add "Bearer " here.
		Authorization: await getBkashToken(),
		"X-App-Key": config.bkash_app_key,
	});

/** Only a stand-in on this computer may answer without https. */
const isSafeAddress = (address: string) =>
	address.startsWith(
		config.bkash_base_url.startsWith("https://") ? "https://" : "http",
	);

/** Starts a payment. The customer approves it at `paymentUrl`. */
export const createBkashPayment = async ({
	amount,
	merchantInvoiceNumber,
	callbackURL,
}: IBkashCreatePayload) => {
	const answer = await callBkash<IBkashCreateAnswer>("/payment/create", {
		payerReference: merchantInvoiceNumber,
		callbackURL,
		amount: amount.toFixed(2),
		currency: "BDT",
		intent: "sale",
		merchantInvoiceNumber,
	});
	const { paymentId, bkashURL } = answer;
	if (!paymentId || !bkashURL || !isSafeAddress(bkashURL)) {
		throw new Error(
			`bKash create refused: ${answer.externalCode} ${answer.errorMessageEn}`,
		);
	}
	return { paymentId, paymentUrl: bkashURL };
};

/** Takes the money for a payment that the customer approved. */
export const executeBkashPayment = (paymentId: string) =>
	callBkash<IBkashPaymentAnswer>("/payment/execute", { paymentId });

/** Asks what became of a payment. */
export const queryBkashPayment = (paymentId: string) =>
	callBkash<IBkashPaymentAnswer>("/query/payment", { paymentId });
