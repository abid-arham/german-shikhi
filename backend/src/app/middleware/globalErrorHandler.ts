import type { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import type { TErrorCode } from "../utils/AppError";
import { AppError } from "../utils/AppError";

interface IErrorAnswer {
	statusCode: number;
	code: TErrorCode;
	message: string;
}

/** express.json() marks its own refusals, such as broken or too long JSON, with a status. */
const isBodyError = (error: unknown): error is Error & { status: number } =>
	error instanceof Error && "status" in error && Number(error.status) < 500;

const toAnswer = (error: unknown): IErrorAnswer => {
	if (error instanceof AppError) {
		const { statusCode, code, message } = error;
		return { statusCode, code, message };
	}
	if (isBodyError(error)) {
		return {
			statusCode: error.status,
			code: "bad-request",
			message: error.message,
		};
	}
	return {
		statusCode: httpStatus.INTERNAL_SERVER_ERROR,
		code: "server",
		message: "Internal Server Error", // details stay in the log
	};
};

export const globalErrorHandler = (
	error: unknown,
	_req: Request,
	res: Response,
	_next: NextFunction,
) => {
	const answer = toAnswer(error);
	if (answer.statusCode >= httpStatus.INTERNAL_SERVER_ERROR) {
		console.error("Error from Global Error Handler:", error);
	}
	res.status(answer.statusCode).json({ success: false, ...answer });
};
