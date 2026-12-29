import cors from "cors";
import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import httpStatus from "http-status";
import config from "./app/config";
import { globalErrorHandler } from "./app/middleware/globalErrorHandler";
import { notFound } from "./app/middleware/notFound";
import { BdappsRoutes } from "./app/module/bdapps/bdapps.route";
import { SubscriptionRoutes } from "./app/module/subscription/subscription.route";

const app: Application = express();

app.disable("x-powered-by");
// The proxy adds the address it saw itself at the end of the list. Earlier ones can be made up.
app.set("trust proxy", config.behind_proxy ? 1 : false);

app.use(cors({ origin: new URL(config.frontend_url).origin }));
app.use(express.json({ limit: "4kb" }));
app.use((_req, res, next) => {
	res.set("Cache-Control", "no-store"); // answers hold tickets
	next();
});

// Always there: bdapps wants the address before it gives out the login.
app.use("/api/v1/bdapps", BdappsRoutes);

// Exists only once the login is set.
if (config.bdapps_app_id) {
	app.use("/api/v1/subscription", SubscriptionRoutes);
}

// Basic route
app.get("/", (_req: Request, res: Response) => {
	res.status(httpStatus.OK).json({
		success: true,
		message: "Welcome to German Shikhi Backend",
	});
});

app.use(notFound);
app.use(globalErrorHandler);

export default app;
