import { randomUUID } from "node:crypto";
import config from "../config";
import type {
	IBdappsAnswer,
	IBdappsOtpAnswer,
	IBdappsSubscriptionAnswer,
} from "./bdapps.interface";

// One number that logs in with a fixed code, without an SMS or a charge. It answers the way bdapps does.
// The number and its code are only in the server's settings. Once TEST_PHONE is gone, its tickets end too.

const SUBSCRIBER = "test-number";
const SUCCESS: IBdappsAnswer = { statusCode: "S1000", statusDetail: "Success" };

/** The codes asked for since the server started. Few, since requests are limited. */
const references = new Set<string>();

const isPhone = (phone: string) =>
	config.test_phone !== "" && phone === config.test_phone;

const isReference = (referenceNo: string) => references.has(referenceNo);

const isSubscriber = (subscriberId: string) => subscriberId === SUBSCRIBER;

const requestOtp = (): IBdappsOtpAnswer => {
	const referenceNo = randomUUID();
	references.add(referenceNo);
	return { ...SUCCESS, referenceNo };
};

const verifyOtp = (otp: string): IBdappsSubscriptionAnswer =>
	otp === config.test_otp
		? {
				...SUCCESS,
				subscriberId: SUBSCRIBER,
				subscriptionStatus: "REGISTERED",
			}
		: { statusCode: "E1850", statusDetail: "Wrong code for the test number" };

const getStatus = (): IBdappsSubscriptionAnswer => ({
	...SUCCESS,
	subscriptionStatus: config.test_phone ? "REGISTERED" : "UNREGISTERED",
});

const unsubscribe = (): IBdappsSubscriptionAnswer => ({
	...SUCCESS,
	subscriptionStatus: "UNREGISTERED",
});

export const testNumber = {
	isPhone,
	isReference,
	isSubscriber,
	requestOtp,
	verifyOtp,
	getStatus,
	unsubscribe,
};
