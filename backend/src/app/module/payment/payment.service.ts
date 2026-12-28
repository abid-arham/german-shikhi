import { randomUUID } from "node:crypto";
import httpStatus from "http-status";
import type { Payment } from "../../../generated/prisma/client";
import { PaymentStatus } from "../../../generated/prisma/enums";
import config from "../../config";
import {
	createBkashPayment,
	executeBkashPayment,
	getBkashToken,
	queryBkashPayment,
} from "../../lib/bkash";
import type { IBkashPaymentAnswer } from "../../lib/bkash.interface";
import { prisma } from "../../lib/prisma";
import { AppError } from "../../utils/AppError";
import { DAY, fromNow, HOUR } from "../../utils/date";
import { countAttempt } from "../../utils/rateLimit";
import { ticketUtils } from "../../utils/ticket";
import type {
	ICreatePaymentPayload,
	IPaymentCallbackQuery,
	IRestoreTicketPayload,
} from "./payment.interface";

/** How many times one payment's ticket can be handed out. */
const MOST_PHONES = 5;

/** The last four digits must not be guessable. */
const RESTORES_PER_TRX = 10;

/** bKash forgets an unfinished payment after a while, so we stop asking too. */
const STILL_OPEN = 3 * HOUR;

const createPayment = async (payload: ICreatePaymentPayload) => {
	const oldTicket = await ticketUtils.readTicket(payload.ticket);
	const daysToKeep = oldTicket && !oldTicket.sub ? oldTicket.until : null;

	const merchantInvoiceNumber = randomUUID();
	const { paymentId, paymentUrl } = await createBkashPayment({
		amount: config.ticket_price,
		merchantInvoiceNumber,
		callbackURL: `${config.backend_url}/api/v1/payment/callback`,
	});

	await prisma.payment.create({
		data: {
			amount: config.ticket_price,
			merchantInvoiceNumber,
			bkashPaymentId: paymentId,
			validAfter: daysToKeep ? new Date(daysToKeep) : null,
			createdAt: new Date(),
		},
	});

	return { paymentUrl };
};

/** Asks bKash to take the money, once in this payment's life: a late retry could charge someone who was told it failed. */
const executeOnce = async (
	bkashPaymentId: string,
): Promise<IBkashPaymentAnswer | null> => {
	const { count } = await prisma.payment.updateMany({
		where: { bkashPaymentId, status: PaymentStatus.PENDING },
		data: { status: PaymentStatus.EXECUTED },
	});
	if (!count) {
		return null;
	}
	try {
		return await executeBkashPayment(bkashPaymentId);
	} catch (error) {
		console.error("bKash execute got no answer:", bkashPaymentId, error);
		return null;
	}
};

const isRightAmount = (answer: IBkashPaymentAnswer) =>
	Number(answer.amount) === config.ticket_price && answer.currency === "BDT";

const collectPayment = async (
	bkashPaymentId: string,
): Promise<Payment | null> => {
	const payment = await prisma.payment.findUnique({
		where: { bkashPaymentId },
	});
	if (!payment || payment.status === PaymentStatus.PAID) {
		return payment;
	}

	await getBkashToken(); // sign in first, so that a refused sign-in doesn't use up the one try
	let answer = await executeOnce(bkashPaymentId);
	if (answer?.transactionStatus !== "Completed") {
		answer = await queryBkashPayment(bkashPaymentId);
	}
	if (!answer?.transactionStatus) {
		throw new Error(
			`bKash gave no status for ${bkashPaymentId}: ${answer?.externalCode} ${answer?.errorMessageEn}`,
		);
	}
	if (answer.transactionStatus !== "Completed") {
		return null;
	}
	if (!isRightAmount(answer) || !answer.trxId) {
		throw new Error(
			`Payment ${bkashPaymentId} doesn't match the price: ${answer.amount} ${answer.currency}`,
		);
	}

	const startsAt = Math.max(Date.now(), payment.validAfter?.getTime() ?? 0);
	return prisma.payment.update({
		where: { bkashPaymentId },
		data: {
			status: PaymentStatus.PAID,
			bkashTrxId: answer.trxId,
			payerLastDigits: answer.payerAccount?.slice(-4),
			validUntil: new Date(startsAt + config.ticket_days * DAY),
		},
	});
};

const settling = new Map<string, Promise<Payment | null>>();

/**
 * The paid payment, after taking its money if needed. Null means that it wasn't paid; an error means that we don't know yet.
 * A page loaded twice shares one attempt.
 */
const settlePayment = (bkashPaymentId: string) => {
	const running = settling.get(bkashPaymentId);
	if (running) {
		return running;
	}
	const attempt = collectPayment(bkashPaymentId).finally(() =>
		settling.delete(bkashPaymentId),
	);
	settling.set(bkashPaymentId, attempt);
	return attempt;
};

const issueTicket = async ({ id, validUntil, bkashTrxId }: Payment) => {
	if (!validUntil || !bkashTrxId || validUntil.getTime() <= Date.now()) {
		throw new AppError(
			httpStatus.BAD_REQUEST,
			"ended",
			"This ticket has ended",
		);
	}
	const { count } = await prisma.payment.updateMany({
		where: { id, handedOut: { lt: MOST_PHONES } },
		data: { handedOut: { increment: 1 } },
	});
	if (!count) {
		throw new AppError(
			httpStatus.BAD_REQUEST,
			"phones",
			`This ticket was already opened ${MOST_PHONES} times`,
		);
	}
	return ticketUtils.signTicket({
		until: validUntil.getTime(),
		trx: bkashTrxId,
	});
};

/** The part after # that tells the frontend how the payment ended. */
const getCallbackResult = async ({
	paymentID = "",
	status,
}: IPaymentCallbackQuery) => {
	if (status === "cancel") {
		return "pay-cancel";
	}
	if (status !== "success") {
		return "pay-failed";
	}
	try {
		const payment = await settlePayment(paymentID);
		return payment ? `ticket=${await issueTicket(payment)}` : "pay-failed";
	} catch (error) {
		if (error instanceof AppError && error.code !== "busy") {
			return `pay-${error.code}`;
		}
		console.error("Payment not settled yet:", paymentID, error);
		return `pay-wait-${encodeURIComponent(paymentID)}`;
	}
};

const paymentCallback = async (query: IPaymentCallbackQuery) => ({
	redirectUrl: `${config.frontend_url}#${await getCallbackResult(query)}`,
});

const restoreTicket = async ({ trxId, wallet }: IRestoreTicketPayload) => {
	countAttempt(`restore-trx:${trxId}`, RESTORES_PER_TRX);
	const payment = await prisma.payment.findUnique({
		where: { bkashTrxId: trxId },
	});
	if (!payment || payment.payerLastDigits !== wallet) {
		throw new AppError(
			httpStatus.NOT_FOUND,
			"not-found",
			"No ticket with this TrxID and number",
		);
	}
	return { ticket: await issueTicket(payment) };
};

/** Looks again at payments whose answer never came. */
const settleOpenPayments = async () => {
	const payments = await prisma.payment.findMany({
		where: {
			status: PaymentStatus.EXECUTED,
			createdAt: { gt: fromNow(-STILL_OPEN) },
		},
		select: { bkashPaymentId: true },
	});
	for (const { bkashPaymentId } of payments) {
		try {
			await settlePayment(bkashPaymentId);
		} catch (error) {
			console.error("Payment still unknown:", bkashPaymentId, error);
		}
	}
};

export const PaymentService = {
	createPayment,
	paymentCallback,
	restoreTicket,
	settleOpenPayments,
};
