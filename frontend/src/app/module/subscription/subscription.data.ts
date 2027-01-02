import config from "../../config";
import { t } from "../../language/language";
import type { TIconName } from "../../utils/dom";
import { toTaka } from "../../utils/format";

/** The numbers that can subscribe. Airtel's 016 numbers became Cirkle in August 2026. */
export const OPERATORS = "Robi বা Cirkle";

export const DAILY_PRICE = toTaka(config.daily_price);

export const TAX_NOTE = "ভ্যাট, এসডি ও এসসি সহ";

export const SIGN_UP_STEPS = [
	"মোবাইল নম্বর দিন",
	"SMS-এ আসা OTP দিন",
	"সাবস্ক্রিপশন চালু হবে, প্রতিদিন নিজে থেকে নবায়ন হবে",
	"পুরো কোর্স খুলে যাবে, শেখা শুরু করুন",
];

export const BENEFITS: [icon: TIconName, text: string][] = [
	["book", "১২টি শহরের সব পাঠ আর ৬৫০টি শব্দ"],
	["sound", "১২ পর্বের গল্প, প্রতিটি কথা কণ্ঠে"],
	["table", "পুরো A1 ব্যাকরণ, সহজ বাংলায়"],
	["mic", "নিজের কণ্ঠ রেকর্ড করে মিলিয়ে দেখা"],
	["hall", "উচ্চারণের গাইড আর সব গেম"],
	["train", "২টি পুরো মক পরীক্ষা"],
];

export const SUBSCRIPTION_QUESTIONS: [question: string, answer: string][] = [
	[
		"সাবস্ক্রিপশনের খরচ কত?",
		t`দিনে ${DAILY_PRICE}, ${TAX_NOTE}। টাকা কাটে আপনার ফোনের ব্যালেন্স থেকে, আর বন্ধ না করা পর্যন্ত প্রতিদিন নিজে থেকে নবায়ন হয়।`,
	],
	[
		"কোন নম্বর দিয়ে সাবস্ক্রাইব করা যায়?",
		t`শুধু ${OPERATORS} নম্বর দিয়ে। Airtel এখন Cirkle, তাই পুরোনো Airtel নম্বরও চলবে। অন্য অপারেটরের নম্বর দিয়ে এখন নেওয়া যায় না।`,
	],
	[
		"কয়টি ডিভাইসে চলবে?",
		"একটি নম্বর দিয়ে একসঙ্গে ২টি ডিভাইসে। তৃতীয় ডিভাইসে লগইন করলে সবচেয়ে আগেরটি লগআউট হয়ে যাবে।",
	],
	[
		"সাবস্ক্রিপশন কীভাবে বন্ধ করব?",
		"প্ল্যান পাতায় “সাবস্ক্রিপশন বন্ধ করুন” বোতামে চাপ দিন। তারপর আর টাকা কাটবে না।",
	],
];
