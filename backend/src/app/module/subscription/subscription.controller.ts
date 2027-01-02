import type { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { SubscriptionService } from "./subscription.service";

const requestOtp = catchAsync(async (req: Request, res: Response) => {
	const result = await SubscriptionService.requestOtp(req.body);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "OTP sent successfully",
		data: result,
	});
});

const verifyOtp = catchAsync(async (req: Request, res: Response) => {
	const result = await SubscriptionService.verifyOtp(req.body);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Subscription started successfully",
		data: result,
	});
});

const refresh = catchAsync(async (req: Request, res: Response) => {
	const result = await SubscriptionService.refresh(req.body);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Subscription checked successfully",
		data: result,
	});
});

const logOut = catchAsync(async (req: Request, res: Response) => {
	const result = await SubscriptionService.logOut(req.body);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Logged out successfully",
		data: result,
	});
});

const cancel = catchAsync(async (req: Request, res: Response) => {
	const result = await SubscriptionService.cancel(req.body);
	sendResponse(res, {
		statusCode: httpStatus.OK,
		success: true,
		message: "Subscription cancelled successfully",
		data: result,
	});
});

export const SubscriptionController = {
	requestOtp,
	verifyOtp,
	refresh,
	logOut,
	cancel,
};
