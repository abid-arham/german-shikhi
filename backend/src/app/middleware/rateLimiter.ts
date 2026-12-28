import type { NextFunction, Request, Response } from "express";
import { countAttempt } from "../utils/rateLimit";

/** Allows `most` requests an hour from one address. */
export const rateLimiter = (name: string, most: number) => {
	return (req: Request, _res: Response, next: NextFunction) => {
		countAttempt(`${name}:${req.ip}`, most);
		next();
	};
};
