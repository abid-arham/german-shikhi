import z from "zod";

const CreatePaymentZodSchema = z.object({
	ticket: z.string().optional(),
});

const RestoreTicketZodSchema = z.object({
	trxId: z.string("TrxID is required").trim().toUpperCase().min(1),
	wallet: z.string().regex(/^\d{4}$/, "Wallet must be the last four digits"),
});

const PaymentCallbackZodSchema = z.object({
	paymentID: z.string().optional().catch(undefined),
	status: z.string().optional().catch(undefined),
});

export const PaymentValidation = {
	CreatePaymentZodSchema,
	RestoreTicketZodSchema,
	PaymentCallbackZodSchema,
};
