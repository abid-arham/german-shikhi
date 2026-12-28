// Stands in for bKash: the four calls that src/app/lib/bkash.ts makes, and the page where the customer approves.
// It shows that our side works, not that bKash accepts it.
import { randomBytes, randomUUID } from "node:crypto";
import express, {
	type NextFunction,
	type Request,
	type Response,
} from "express";
import type {
	IBkashSandboxState,
	ISandboxPayment,
	TCheckoutChoice,
} from "./bkash.interface";
import { checkoutPage, SANDBOX_WALLET } from "./bkash.page";

export const BKASH_LOGIN = {
	BKASH_USERNAME: "sandbox-user",
	BKASH_PASSWORD: "sandbox-password",
	BKASH_APP_KEY: "sandbox-key",
	BKASH_APP_SECRET: "sandbox-secret",
};

const TOKEN = "sandbox-token";

const CALLBACK_STATUS: Record<TCheckoutChoice, string> = {
	pay: "success",
	lost: "success",
	cancel: "cancel",
	fail: "failure",
};

const refusal = (errorMessageEn: string) => ({
	externalCode: "SANDBOX",
	errorMessageEn,
});

export const createBkashSandbox = () => {
	const payments = new Map<string, ISandboxPayment>();
	const state: IBkashSandboxState = { acceptsSignIn: true, calls: [] };

	/** Answers with the payment, unless this answer should get lost. */
	const sendPayment = (res: Response, payment: ISandboxPayment) => {
		if (payment.answersToLose > 0) {
			payment.answersToLose -= 1;
			res.destroy();
			return;
		}
		const { id, transactionStatus, amount, currency, trxId, payerAccount } =
			payment;
		res.json({
			paymentId: id,
			transactionStatus,
			amount: state.reportedAmount ?? amount,
			currency,
			trxId,
			payerAccount,
		});
	};

	const grantToken = (req: Request, res: Response) => {
		const isKnown =
			req.get("username") === BKASH_LOGIN.BKASH_USERNAME &&
			req.get("password") === BKASH_LOGIN.BKASH_PASSWORD &&
			req.body.app_key === BKASH_LOGIN.BKASH_APP_KEY &&
			req.body.app_secret === BKASH_LOGIN.BKASH_APP_SECRET;
		res.json(
			isKnown && state.acceptsSignIn
				? { id_token: TOKEN, expires_in: 3600 }
				: { statusCode: "SANDBOX", statusMessage: "Wrong sign-in" },
		);
	};

	const checkToken = (req: Request, res: Response, next: NextFunction) => {
		if (
			req.get("authorization") !== TOKEN ||
			req.get("x-app-key") !== BKASH_LOGIN.BKASH_APP_KEY
		) {
			res.status(401).json(refusal("Not signed in"));
			return;
		}
		next();
	};

	const createPayment = (req: Request, res: Response) => {
		const { amount, currency, callbackURL } = req.body;
		const payment: ISandboxPayment = {
			id: randomUUID(),
			amount,
			currency,
			callbackURL,
			transactionStatus: "Initiated",
			isApproved: false,
			answersToLose: 0,
		};
		payments.set(payment.id, payment);
		res.json({
			paymentId: payment.id,
			bkashURL: `http://${req.get("host")}/checkout/${payment.id}`,
		});
	};

	const executePayment = (req: Request, res: Response) => {
		const payment = payments.get(req.body.paymentId);
		if (!payment?.isApproved || payment.transactionStatus === "Completed") {
			res.json(refusal("Not approved, or already executed"));
			return;
		}
		payment.transactionStatus = "Completed";
		payment.trxId = `TEST${randomBytes(3).toString("hex").toUpperCase()}`;
		payment.payerAccount = SANDBOX_WALLET;
		sendPayment(res, payment);
	};

	const queryPayment = (req: Request, res: Response) => {
		const payment = payments.get(req.body.paymentId);
		if (!payment) {
			res.json(refusal("No such payment"));
			return;
		}
		sendPayment(res, payment);
	};

	const showCheckout = (
		req: Request<{ id: string }>,
		res: Response,
		next: NextFunction,
	) => {
		const payment = payments.get(req.params.id);
		if (!payment) {
			next();
			return;
		}
		res.send(checkoutPage(payment));
	};

	const finishCheckout = (
		req: Request<{ id: string }>,
		res: Response,
		next: NextFunction,
	) => {
		const payment = payments.get(req.params.id);
		const choice: TCheckoutChoice = req.body.choice;
		if (!payment || !CALLBACK_STATUS[choice]) {
			next();
			return;
		}
		if (choice === "pay" || choice === "lost") {
			payment.isApproved = true;
		}
		if (choice === "lost") {
			payment.answersToLose = 2; // to execute, and to the first query
		}
		res.redirect(
			303,
			`${payment.callbackURL}?paymentID=${payment.id}&status=${CALLBACK_STATUS[choice]}`,
		);
	};

	const app = express();
	app.use(express.json(), express.urlencoded());
	app.use((req, _res, next) => {
		state.calls.push(req.path);
		next();
	});
	app.get("/checkout/:id", showCheckout);
	app.post("/checkout/:id", finishCheckout);
	app.post("/auth/grant-token", grantToken);
	app.post("/payment/create", checkToken, createPayment);
	app.post("/payment/execute", checkToken, executePayment);
	app.post("/query/payment", checkToken, queryPayment);

	return { app, state };
};
