import z from "zod";

/** Allows spaces, dashes and the country code: +880 1812-345678 is 01812345678. */
const RequestOtpZodSchema = z.object({
	phone: z
		.string("Phone number is required")
		.transform((phone) => phone.replace(/[\s-]/g, "").replace(/^\+?88/, ""))
		.pipe(z.string().regex(/^01[3-9]\d{8}$/, "Not a Bangladeshi number")),
});

const VerifyOtpZodSchema = z.object({
	referenceNo: z.string("Reference is required").min(1),
	otp: z.string("OTP is required").regex(/^\d{4,8}$/, "Not a valid OTP"),
});

const SubscriptionZodSchema = z.object({
	ticket: z.string("Ticket is required"),
});

export const SubscriptionValidation = {
	RequestOtpZodSchema,
	VerifyOtpZodSchema,
	SubscriptionZodSchema,
};
