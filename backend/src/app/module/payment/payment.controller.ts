import type { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { PaymentService } from "./payment.service";
import { PaymentValidation } from "./payment.validation";

const createPayment = catchAsync(async (req: Request, res: Response) => {
	const result = await PaymentService.createPayment(req.body);
	sendResponse(res, {
		statusCode: httpStatus.CREATED,
		success: true,
		message: "Payment initiated successfully",
		data: result,
	});
});

const paymentCallback = catchAsync(async (req: Request, res: Response) => {
	const query = PaymentValidation.PaymentCallbackZodSchema.parse(req.query);
	const { redirectUrl } = await PaymentService.paymentCallback(query);
	res.set("Referrer-Policy", "no-referrer").redirect(redirectUrl);
});

const restoreTicket = catchAsync(async (req: Request, res: Response) => {
	const result = await PaymentService.restoreTicket(req.body);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Ticket restored successfully",
		data: result,
	});
});

export const PaymentController = {
	createPayment,
	paymentCallback,
	restoreTicket,
};
