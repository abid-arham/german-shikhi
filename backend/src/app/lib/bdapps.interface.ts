export interface IBdappsAnswer {
	/** "S1000" is success. */
	statusCode?: string;
	statusDetail?: string;
}

export interface IBdappsOtpAnswer extends IBdappsAnswer {
	referenceNo?: string;
}

export interface IBdappsSubscriptionAnswer extends IBdappsAnswer {
	/** The masked number. */
	subscriberId?: string;
	/** Such as "REGISTERED." */
	subscriptionStatus?: string;
}
