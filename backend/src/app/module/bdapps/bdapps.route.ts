import { Router } from "express";
import { BdappsController } from "./bdapps.controller";

const router = Router();

router.post("/subscription", BdappsController.subscriptionNotification);
router.post("/sms", BdappsController.unusedMessage);
router.post("/ussd", BdappsController.unusedMessage);
router.post("/caas", BdappsController.unusedMessage);

export const BdappsRoutes = router;
