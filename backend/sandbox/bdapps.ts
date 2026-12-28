// Stands in for bdapps: sends no SMS, takes no money. The code is always the same.
import { createHash, randomUUID } from "node:crypto";
import express, { type Request, type Response } from "express";

export const SANDBOX_OTP = "1234";

export const BDAPPS_LOGIN = {
	BDAPPS_APP_ID: "APP_SANDBOX",
	BDAPPS_PASSWORD: "sandbox-password",
};

type TSandboxStatus = "REGISTERED." | "UNREGISTERED." | "PENDING CHARGE.";

const success = { statusCode: "S1000", statusDetail: "Success." };

const refusal = (statusDetail: string) => ({
	statusCode: "E1850",
	statusDetail,
});

/** bdapps never gives the number itself, only an id for it. */
const mask = (address: string) =>
	`tel:${createHash("sha256").update(address).digest("base64url")}`;

/** Robi is 018. Cirkle, which was Airtel, is 016. */
const isRobiOrCirkle = (address: string) => /^tel:8801[68]\d{8}$/.test(address);

/** A number that ends in 000 has no balance, to see what the app says then. */
const statusAfterSignUp = (address: string): TSandboxStatus =>
	address.endsWith("000") ? "PENDING CHARGE." : "REGISTERED.";

export const createBdappsSandbox = () => {
	/** Numbers waiting for their code, by reference. */
	const requests = new Map<string, string>();
	const statuses = new Map<string, TSandboxStatus>();

	const requestOtp = (req: Request, res: Response) => {
		const { subscriberId } = req.body;
		if (!isRobiOrCirkle(subscriberId)) {
			res.json(refusal("Not a Robi or Cirkle number"));
			return;
		}
		const referenceNo = randomUUID();
		requests.set(referenceNo, subscriberId);
		res.json({ ...success, referenceNo });
	};

	const verifyOtp = (req: Request, res: Response) => {
		const { referenceNo, otp } = req.body;
		const address = requests.get(referenceNo);
		if (!address || otp !== SANDBOX_OTP) {
			res.json(refusal("Wrong code"));
			return;
		}
		requests.delete(referenceNo);
		const subscriberId = mask(address);
		const subscriptionStatus = statusAfterSignUp(address);
		statuses.set(subscriberId, subscriptionStatus);
		res.json({ ...success, subscriberId, subscriptionStatus });
	};

	const getStatus = (req: Request, res: Response) => {
		const { subscriberId } = req.body;
		const subscriptionStatus = statuses.get(subscriberId) ?? "UNREGISTERED.";
		res.json({ ...success, subscriptionStatus });
	};

	const unsubscribe = (req: Request, res: Response) => {
		statuses.set(req.body.subscriberId, "UNREGISTERED.");
		res.json({ ...success, subscriptionStatus: "UNREGISTERED." });
	};

	const app = express();
	app.use(express.json());
	app.post("/otp/request", requestOtp);
	app.post("/otp/verify", verifyOtp);
	app.post("/subscription/getStatus", getStatus);
	app.post("/subscription/send", unsubscribe);

	return { app, statuses };
};
