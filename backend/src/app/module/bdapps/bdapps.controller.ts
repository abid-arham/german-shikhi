import type { Request, Response } from "express";
import httpStatus from "http-status";
import type { IBdappsAnswer } from "../../lib/bdapps.interface";

/** What may go into the log: a short status, and never a number. */
const STATUS = /^[A-Z_ .]{1,40}$/i;

const RECEIVED: IBdappsAnswer = {
	statusCode: "S1000",
	statusDetail: "Success",
};

/**
 * bdapps reports here that somebody subscribed or stopped.
 * Anyone can send such a message, so it changes nothing: a subscription's status always comes from asking bdapps.
 */
const subscriptionNotification = (req: Request, res: Response) => {
	const status: unknown = req.body?.status;
	const isReadable = typeof status === "string" && STATUS.test(status);
	console.log(`bdapps notification: ${isReadable ? status : "no status"}`);
	res.status(httpStatus.OK).json(RECEIVED);
};

/**
 * An SMS to the app, somebody dialling its USSD code, or news of a one-time charge (CaaS).
 * The course uses none of them, but bdapps' form asks for the addresses. What was sent isn't kept or logged.
 */
const unusedMessage = (_req: Request, res: Response) => {
	res.status(httpStatus.OK).json(RECEIVED);
};

export const BdappsController = { subscriptionNotification, unusedMessage };
