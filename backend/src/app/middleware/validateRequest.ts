import type { NextFunction, Request, Response } from "express";
import httpStatus from "http-status";
import type { z } from "zod";
import type { TErrorCode } from "../utils/AppError";
import { AppError } from "../utils/AppError";

/** Checks the body and replaces it with the parsed one. `code` is what the frontend gets when it's wrong. */
export const validateRequest = (
	zodSchema: z.ZodType,
	code: TErrorCode = "bad-request",
) => {
	return (req: Request, _res: Response, next: NextFunction) => {
		if (!req.is("application/json")) {
			throw new AppError(
				httpStatus.UNSUPPORTED_MEDIA_TYPE,
				"bad-request",
				"Send the request as application/json",
			);
		}
		const result = zodSchema.safeParse(req.body ?? {});
		if (!result.success) {
			throw new AppError(
				httpStatus.BAD_REQUEST,
				code,
				result.error.issues[0].message,
			);
		}
		req.body = result.data;
		next();
	};
};
