import { Router } from "express";
import { BdappsController } from "./bdapps.controller";

const router = Router();

router.post("/subscription", BdappsController.subscriptionNotification);

export const BdappsRoutes = router;
