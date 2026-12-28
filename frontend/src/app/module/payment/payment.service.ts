import config from "../../config";
import { postToApi } from "../../lib/api";
import { state } from "../../lib/store";
import type { ITicketAnswer } from "../ticket/ticket.interface";
import type {
	ICreatedPayment,
	ICreatePaymentPayload,
	IRestoreTicketPayload,
} from "./payment.interface";

const createPayment = () => {
	const payload: ICreatePaymentPayload = { ticket: state.ticket };
	return postToApi<ICreatedPayment>("/payment/create", payload);
};

const restoreTicket = (payload: IRestoreTicketPayload) =>
	postToApi<ITicketAnswer>("/payment/restore", payload);

/** Asks the backend to look at a payment again whose answer never came. */
const checkAgainUrl = (paymentId: string) =>
	`${config.api_url}/api/v1/payment/callback?status=success&paymentID=${encodeURIComponent(paymentId)}`;

export const PaymentService = { createPayment, restoreTicket, checkAgainUrl };
