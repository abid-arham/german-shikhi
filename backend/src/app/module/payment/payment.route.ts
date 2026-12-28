import { Router } from "express";
import { rateLimiter } from "../../middleware/rateLimiter";
import { validateRequest } from "../../middleware/validateRequest";
import { PaymentController } from "./payment.controller";
import { PaymentValidation } from "./payment.validation";

const router = Router();

router.post(
	"/create",
	rateLimiter("create-payment", 30),
	validateRequest(PaymentValidation.CreatePaymentZodSchema),
	PaymentController.createPayment,
);
router.get("/callback", PaymentController.paymentCallback);
router.post(
	"/restore",
	rateLimiter("restore-ticket", 30),
	validateRequest(PaymentValidation.RestoreTicketZodSchema, "not-found"),
	PaymentController.restoreTicket,
);

export const PaymentRoutes = router;
