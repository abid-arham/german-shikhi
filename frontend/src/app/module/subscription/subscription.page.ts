import { field, requestForm } from "../../components/requestForm";
import config from "../../config";
import { t, toTitle } from "../../language/language";
import { ApiError } from "../../lib/api";
import { go, renderRoute } from "../../lib/router";
import { button, h, icon, setLabel, setText, statusBox } from "../../utils/dom";
import { TicketPage } from "../ticket/ticket.page";
import { TicketService } from "../ticket/ticket.service";
import {
	BENEFITS,
	DAILY_PRICE,
	OPERATORS,
	SIGN_UP_STEPS,
	TAX_NOTE,
} from "./subscription.data";
import type { ISignUp } from "./subscription.interface";
import { SubscriptionService } from "./subscription.service";

const PRICE_LINE = t`দিনে ${DAILY_PRICE} (${TAX_NOTE})`;

const isOffered = () => !TicketService.isPaid();

/** Second step: the code from the SMS. Opens the course. */
const otpForm = (referenceNo: string, answer: HTMLElement) => {
	const otp = field("SMS-এ আসা OTP", {
		name: "otp",
		inputMode: "numeric",
		autocomplete: "one-time-code",
		maxLength: 8,
	});
	const form = requestForm({
		submitLabel: "OTP মিলিয়ে চালু করুন",
		fields: [otp],
		answer,
		send: async () => {
			const { ticket } = await SubscriptionService.verifyOtp({
				referenceNo,
				otp: otp.getValue(),
			});
			await TicketPage.openTicket(ticket);
		},
	});
	return { form, input: otp.input };
};

/** The sign-up: a Robi or Cirkle number, then the code sent to it. Members sign in the same way on another phone. */
const signUpCard = (): ISignUp => {
	const answer = statusBox();
	const title = h("h2");
	const terms = h("p", { className: "small" });
	const phone = field("মোবাইল নম্বর", {
		type: "tel",
		name: "phone",
		autocomplete: "tel",
		placeholder: "018XXXXXXXX",
		maxLength: 16,
	});
	const steps = h("div", {});
	steps.append(
		requestForm({
			submitLabel: "OTP পাঠান",
			fields: [phone],
			answer,
			send: async () => {
				if (!config.api_url) {
					throw new ApiError("not-yet");
				}
				const { referenceNo } = await SubscriptionService.requestOtp({
					phone: phone.getValue(),
				});
				const { form, input } = otpForm(referenceNo, answer);
				steps.replaceChildren(form);
				memberSwitch.remove();
				input.focus();
			},
		}),
	);

	const setMember = (isMember: boolean) => {
		setText(title, isMember ? "সদস্য লগইন" : t`${OPERATORS} নম্বর দিয়ে শুরু করুন`);
		setText(
			terms,
			isMember
				? "যে নম্বরে সাবস্ক্রিপশন চালু আছে, সেটি দিন। OTP মিললে কোর্স এই ফোনেও খুলে যাবে।"
				: "নম্বরে একটি OTP যাবে। সাবস্ক্রিপশনের টাকা আপনার ফোনের ব্যালেন্স থেকে কাটবে।",
		);
		setLabel(
			memberSwitch,
			isMember ? "নতুন? সাবস্ক্রাইব করুন" : "আগে থেকেই সদস্য? লগইন করুন",
		);
		memberSwitch.onclick = () => open(!isMember);
	};
	const open = (isMember: boolean) => {
		setMember(isMember);
		card.scrollIntoView({ block: "center" });
		card.querySelector("input")?.focus({ preventScroll: true });
	};
	const memberSwitch = button("", () => {}, { className: "plain" });
	setMember(false);

	const card = h(
		"section",
		{ className: "card list sign-up" },
		title,
		h("p", {}, h("b", { textContent: PRICE_LINE }), ", নিজে থেকে নবায়ন হয়।"),
		TicketService.isSignUpOpen()
			? null
			: h("p", {
					className: "note",
					textContent: "নম্বর দিয়ে সাইন-আপ শিগগিরই চালু হবে।",
				}),
		steps,
		answer,
		memberSwitch,
		terms,
	);
	return { card, open };
};

/** The strip at the top of the first page. */
const priceStrip = () =>
	h(
		"p",
		{ className: "price-strip" },
		icon("phone"),
		h("span", {
			textContent: t`Robi ও Cirkle-এ ${PRICE_LINE} · পুরো কোর্স`,
		}),
	);

/** One price, everything in it, and how to subscribe. `action` is the button under the list. */
const priceCard = (action: HTMLElement) =>
	h(
		"div",
		{ className: "plans" },
		h(
			"div",
			{ className: "ticket" },
			h(
				"header",
				{},
				h("span", { lang: "de", textContent: "TAGESKARTE" }),
				h("span", { className: "operators", textContent: "Robi · Cirkle" }),
			),
			h(
				"div",
				{ className: "fare" },
				h(
					"div",
					{},
					h("p", { textContent: toTitle("প্রতিদিন") }),
					h("b", { textContent: DAILY_PRICE }),
				),
				h("p", { textContent: TAX_NOTE }),
			),
			h("div", { className: "tear" }),
			h(
				"ul",
				{},
				...BENEFITS.map(([pic, text]) =>
					h("li", {}, icon(pic), h("span", { textContent: text })),
				),
			),
			h("div", { className: "inside list" }, action),
		),
		h(
			"div",
			{ className: "list" },
			h("h3", { textContent: "যেভাবে সাবস্ক্রাইব করবেন" }),
			h(
				"ol",
				{ className: "steps" },
				...SIGN_UP_STEPS.map((step) =>
					h("li", {}, h("p", { textContent: step })),
				),
			),
			h("p", {
				className: "small",
				textContent: t`শুধু ${OPERATORS} গ্রাহকদের জন্য। পুরোনো Airtel নম্বর এখন Cirkle, তাই সেটিও চলবে।`,
			}),
		),
	);

/** On phones: the price and a button at the bottom of the screen, while neither the first button nor the sign-up is in view. */
const stickyOffer = (firstButton: HTMLElement, { card, open }: ISignUp) => {
	const bar = h(
		"div",
		{ className: "offer-bar", hidden: true },
		h(
			"p",
			{},
			h("b", { textContent: t`দিনে ${DAILY_PRICE}` }),
			h("small", { textContent: TAX_NOTE }),
		),
		button("নম্বর দিয়ে শুরু করুন", () => open(false), { className: "main" }),
	);
	let isPastFirst = false;
	let isCardInView = false;
	const observer = new IntersectionObserver((entries) => {
		for (const { target, boundingClientRect, isIntersecting } of entries) {
			if (target === card) {
				isCardInView = isIntersecting;
			} else {
				isPastFirst = boundingClientRect.bottom <= 0;
			}
		}
		bar.hidden = !isPastFirst || isCardInView;
	});
	observer.observe(firstButton);
	observer.observe(card);
	return bar;
};

/** A running subscription, or one that stopped being paid: check it, log out or stop it. */
const subscriptionDesk = () => {
	const answer = statusBox();
	const isPaid = TicketService.isPaid();
	return [
		h(
			"section",
			{ className: "card list" },
			h("h2", { textContent: "আপনার সাবস্ক্রিপশন" }),
			h("p", {
				textContent: isPaid
					? t`সাবস্ক্রিপশন চালু আছে। ফোনের ব্যালেন্স থেকে ${PRICE_LINE} কাটে।`
					: "সাবস্ক্রিপশন এখনো চালু দেখাচ্ছে না। ফোনে ব্যালেন্স আছে কি না দেখুন, তারপর আবার যাচাই করুন।",
			}),
			isPaid
				? null
				: requestForm({
						submitLabel: "আবার যাচাই করুন",
						answer,
						send: async () => {
							await SubscriptionService.refresh();
							renderRoute();
						},
					}),
			button(
				"লগআউট",
				() => {
					SubscriptionService.logOut();
					go("#pay-out");
				},
				{ className: "soft" },
			),
			h("p", {
				className: "small",
				textContent:
					"শুধু এই ডিভাইস থেকে বের হবেন। সাবস্ক্রিপশন চলবে, টাকাও কাটবে। শব্দ আর তারা এখানেই থাকবে।",
			}),
			requestForm({
				submitLabel: "সাবস্ক্রিপশন বন্ধ করুন",
				answer,
				className: "soft",
				send: async () => {
					await SubscriptionService.cancel();
					go("#pay-stopped");
				},
			}),
		),
		answer,
	];
};

export const SubscriptionPage = {
	isOffered,
	signUpCard,
	priceStrip,
	priceCard,
	stickyOffer,
	subscriptionDesk,
};
