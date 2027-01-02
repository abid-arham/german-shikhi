import { Router } from "express";
import { rateLimiter } from "../../middleware/rateLimiter";
import { validateRequest } from "../../middleware/validateRequest";
import { SubscriptionController } from "./subscription.controller";
import { SubscriptionValidation } from "./subscription.validation";

const router = Router();

router.post(
	"/request-otp",
	rateLimiter("request-otp", 30),
	validateRequest(SubscriptionValidation.RequestOtpZodSchema, "phone"),
	SubscriptionController.requestOtp,
);
router.post(
	"/verify-otp",
	validateRequest(SubscriptionValidation.VerifyOtpZodSchema, "code"),
	SubscriptionController.verifyOtp,
);
router.post(
	"/refresh",
	validateRequest(SubscriptionValidation.SubscriptionZodSchema, "no-ticket"),
	SubscriptionController.refresh,
);
router.post(
	"/logout",
	validateRequest(SubscriptionValidation.SubscriptionZodSchema, "no-ticket"),
	SubscriptionController.logOut,
);
router.post(
	"/cancel",
	validateRequest(SubscriptionValidation.SubscriptionZodSchema, "no-ticket"),
	SubscriptionController.cancel,
);

export const SubscriptionRoutes = router;
