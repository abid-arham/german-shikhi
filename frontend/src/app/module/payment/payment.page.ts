import { field, requestForm } from "../../components/requestForm";
import config from "../../config";
import { h } from "../../utils/dom";
import { toBangla, toTaka } from "../../utils/format";
import { TicketPage } from "../ticket/ticket.page";
import { PaymentService } from "./payment.service";

const PRICE = toTaka(config.ticket_price);
const DAYS = toBangla(config.ticket_days);

/** Goes to bKash's page to pay. `isRenewal` adds days to a running ticket. */
const payForm = (answer: HTMLElement, isRenewal = false) => [
	requestForm({
		submitLabel: isRenewal
			? `আরও ${DAYS} দিন যোগ করুন: ${PRICE}`
			: `bKash-এ ${DAYS} দিনের টিকিট: ${PRICE}`,
		answer,
		send: async () => {
			const { paymentUrl } = await PaymentService.createPayment();
			location.assign(paymentUrl);
		},
	}),
	h("p", {
		className: "small center",
		textContent: `একবার দিলে ${DAYS} দিন। নিজে থেকে আবার টাকা কাটে না।`,
	}),
];

/** Brings a paid ticket back on another phone, or after the browser's data was cleared. */
const restoreForm = (answer: HTMLElement) => {
	const trxId = field("bKash মেসেজের TrxID", {
		name: "trx",
		autocapitalize: "characters",
		spellcheck: false,
		maxLength: 20,
	});
	const wallet = field("যে নম্বর থেকে টাকা দিয়েছেন, তার শেষ ৪ সংখ্যা", {
		name: "wallet",
		inputMode: "numeric",
		maxLength: 4,
	});
	return h(
		"details",
		{},
		h("summary", { textContent: "আগেই টাকা দিয়েছেন? টিকিট ফিরিয়ে আনুন" }),
		h(
			"div",
			{ className: "inside" },
			requestForm({
				submitLabel: "টিকিট ফিরিয়ে আনুন",
				fields: [trxId, wallet],
				answer,
				className: "soft",
				send: async () => {
					const { ticket } = await PaymentService.restoreTicket({
						trxId: trxId.getValue(),
						wallet: wallet.getValue(),
					});
					await TicketPage.openTicket(ticket);
				},
			}),
		),
	);
};

const checkAgainLink = (paymentId: string) =>
	h("a", {
		className: "button main",
		href: PaymentService.checkAgainUrl(paymentId),
		textContent: "আবার যাচাই করুন",
	});

export const PaymentPage = { payForm, restoreForm, checkAgainLink };
