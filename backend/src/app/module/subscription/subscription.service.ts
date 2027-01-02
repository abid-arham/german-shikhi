import httpStatus from "http-status";
import type { Subscriber } from "../../../generated/prisma/client";
import config from "../../config";
import {
	getBdappsStatus,
	requestBdappsOtp,
	unsubscribeFromBdapps,
	verifyBdappsOtp,
} from "../../lib/bdapps";
import type {
	IBdappsAnswer,
	IBdappsSubscriptionAnswer,
} from "../../lib/bdapps.interface";
import { prisma } from "../../lib/prisma";
import { testNumber } from "../../lib/testNumber";
import type { TErrorCode } from "../../utils/AppError";
import { AppError } from "../../utils/AppError";
import { DAY } from "../../utils/date";
import { countAttempt } from "../../utils/rateLimit";
import { ticketUtils } from "../../utils/ticket";
import type {
	IRequestOtpPayload,
	ISubscriptionPayload,
	ISubscriptionResult,
	IVerifyOtpPayload,
	TSubscriptionStatus,
} from "./subscription.interface";

/** A ticket lasts this long without internet, then the app must ask again. */
const TICKET_DAYS = 7;

const SMS_PER_PHONE = 3; // every request sends that person an SMS
const LOGINS_PER_TEST_NUMBER = 15; // no SMS, but every one allows more tries at the code
const TRIES_PER_OTP = 5;
const REQUESTS_PER_SUBSCRIBER = 20;

/** Without bdapps' login, only the test number gets further. */
const checkIsOpen = (isTest: boolean) => {
	if (!isTest && !config.bdapps_app_id) {
		throw new AppError(
			httpStatus.SERVICE_UNAVAILABLE,
			"not-yet",
			"Sign-up isn't open yet",
		);
	}
};

const isSuccess = (answer: IBdappsAnswer) => answer.statusCode === "S1000";

const refuse = (step: string, answer: IBdappsAnswer, code: TErrorCode) => {
	console.error(`bdapps ${step}: ${answer.statusCode} ${answer.statusDetail}`);
	return new AppError(
		httpStatus.BAD_REQUEST,
		code,
		`bdapps refused the ${step}`,
	);
};

const readStatus = ({
	subscriptionStatus = "",
}: IBdappsSubscriptionAnswer): TSubscriptionStatus => {
	const status = subscriptionStatus.replace(/\W+$/, "").toUpperCase(); // their samples end in a dot
	if (status === "REGISTERED") {
		return "active";
	}
	return status === "UNREGISTERED" ? "ended" : "pending";
};

/** A ticket names our own id, never the phone number. */
const createTicket = (id: string, status: TSubscriptionStatus) =>
	ticketUtils.signTicket({
		until: Date.now() + (status === "active" ? TICKET_DAYS * DAY : 0),
		sub: id,
	});

const findSubscriber = async ({
	ticket,
}: ISubscriptionPayload): Promise<Subscriber> => {
	const id = (await ticketUtils.readTicket(ticket))?.sub;
	const subscriber = id
		? await prisma.subscriber.findUnique({ where: { id } })
		: null;
	if (!subscriber) {
		throw new AppError(
			httpStatus.BAD_REQUEST,
			"no-ticket",
			"This isn't a subscription's ticket",
		);
	}
	countAttempt(`subscriber:${subscriber.id}`, REQUESTS_PER_SUBSCRIBER);
	return subscriber;
};

const requestOtp = async ({ phone }: IRequestOtpPayload) => {
	const isTest = testNumber.isPhone(phone);
	checkIsOpen(isTest);
	countAttempt(
		`otp-phone:${phone}`,
		isTest ? LOGINS_PER_TEST_NUMBER : SMS_PER_PHONE,
	);
	const answer = isTest
		? testNumber.requestOtp()
		: await requestBdappsOtp(phone);
	if (!isSuccess(answer) || !answer.referenceNo) {
		throw refuse("OTP request", answer, "refused");
	}
	return { referenceNo: answer.referenceNo };
};

const verifyOtp = async ({ referenceNo, otp }: IVerifyOtpPayload) => {
	const isTest = testNumber.isReference(referenceNo);
	checkIsOpen(isTest);
	countAttempt(`otp-reference:${referenceNo}`, TRIES_PER_OTP);
	const answer = isTest
		? testNumber.verifyOtp(otp)
		: await verifyBdappsOtp(referenceNo, otp);
	if (!isSuccess(answer) || !answer.subscriberId) {
		throw refuse("OTP check", answer, "code");
	}
	const { id } = await prisma.subscriber.upsert({
		where: { bdappsSubscriberId: answer.subscriberId },
		create: { bdappsSubscriberId: answer.subscriberId },
		update: {},
	});
	return { ticket: await createTicket(id, readStatus(answer)) };
};

const refresh = async (
	payload: ISubscriptionPayload,
): Promise<ISubscriptionResult> => {
	const { id, bdappsSubscriberId } = await findSubscriber(payload);
	const answer = testNumber.isSubscriber(bdappsSubscriberId)
		? testNumber.getStatus()
		: await getBdappsStatus(bdappsSubscriberId);
	if (!isSuccess(answer)) {
		throw refuse("status check", answer, "refused");
	}
	const status = readStatus(answer);
	return status === "active"
		? { status, ticket: await createTicket(id, status) }
		: { status };
};

const cancel = async (
	payload: ISubscriptionPayload,
): Promise<ISubscriptionResult> => {
	const { bdappsSubscriberId } = await findSubscriber(payload);
	const answer = testNumber.isSubscriber(bdappsSubscriberId)
		? testNumber.unsubscribe()
		: await unsubscribeFromBdapps(bdappsSubscriberId);
	if (!isSuccess(answer) || readStatus(answer) !== "ended") {
		throw refuse("cancellation", answer, "refused");
	}
	return { status: "ended" };
};

export const SubscriptionService = { requestOtp, verifyOtp, refresh, cancel };
