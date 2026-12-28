import config from "../config";
import { postJson } from "../utils/postJson";
import type {
	IBdappsAnswer,
	IBdappsOtpAnswer,
	IBdappsSubscriptionAnswer,
} from "./bdapps.interface";

const callBdapps = <T extends IBdappsAnswer>(path: string, payload: object) =>
	postJson<T>(`${config.bdapps_base_url}${path}`, {
		applicationId: config.bdapps_app_id,
		password: config.bdapps_password,
		...payload,
	});

/** Sends an SMS with a code to a number such as 01812345678. */
export const requestBdappsOtp = (phone: string) =>
	callBdapps<IBdappsOtpAnswer>("/otp/request", {
		subscriberId: `tel:88${phone}`,
	});

/** Checks the code. A right one also subscribes the number. */
export const verifyBdappsOtp = (referenceNo: string, otp: string) =>
	callBdapps<IBdappsSubscriptionAnswer>("/otp/verify", { referenceNo, otp });

export const getBdappsStatus = (subscriberId: string) =>
	callBdapps<IBdappsSubscriptionAnswer>("/subscription/getStatus", {
		subscriberId,
	});

export const unsubscribeFromBdapps = (subscriberId: string) =>
	callBdapps<IBdappsSubscriptionAnswer>("/subscription/send", {
		subscriberId,
		action: "0",
	});
