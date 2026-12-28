import config from "../../config";
import { toTaka } from "../../utils/format";
import { SUBSCRIPTION_QUESTIONS } from "../subscription/subscription.data";
import { TicketService } from "../ticket/ticket.service";

export const COURSE_CONTENTS = [
	"১২টি শহর, ৬৫০টি শব্দ, ১৩০টি ছোট পাঠ",
	"১২ পর্বের গল্প, প্রতিটি কথা কণ্ঠে শোনা যায়",
	"পুরো A1 ব্যাকরণ, সহজ বাংলায় আর ছক এঁকে",
	"উচ্চারণের গাইড আর তিনটি গেম",
	"প্রতিটি শব্দ আর বাক্যের উচ্চারণ, ধীরে শোনার সুবিধাসহ",
	"নিজের কণ্ঠ রেকর্ড করে মিলিয়ে দেখা",
	"ভুলে যাওয়ার আগেই পুরোনো শব্দ ফিরিয়ে আনা",
	"২টি পুরো মক পরীক্ষা, Goethe A1-এর মতো সময় আর নম্বরে",
	"একবার খোলা লেভেল ইন্টারনেট ছাড়াও চলে",
];

export const CLASSROOM_COMPARISON = [
	`বাংলাদেশে ক্লাসরুম A1 কোর্সের দাম দেখা গেছে ৳৮,০০০ থেকে ৳৩৯,০০০ (ডিসেম্বর ২০২৬)। এখানে bKash টিকিটে ছয় মাস পড়লে খরচ ${toTaka(config.ticket_price * 6)}।`,
	"তবে ক্লাসে শিক্ষক আপনার বলা আর লেখা শুধরে দেন, এই অ্যাপ তা পারে না। দুটো একসঙ্গেও চালাতে পারেন।",
];

const privacyAnswer = () =>
	[
		"আপনার অগ্রগতি আর কণ্ঠের রেকর্ডিং এই ফোনেই থাকে, কোথাও পাঠানো হয় না। ব্রাউজারের ডেটা মুছলে অগ্রগতিও মুছে যাবে।",
		TicketService.canPayWith("bkash")
			? "bKash-এ টিকিট নিলে আমাদের সার্ভারে শুধু TrxID, মেয়াদ আর নম্বরের শেষ ৪ সংখ্যা থাকে। PIN শুধু bKash-এর পাতায় দেবেন, আমরা তা দেখি না।"
			: "",
		TicketService.canPayWith("bdapps")
			? "ব্যালেন্স থেকে নিলে সাবস্ক্রিপশন মেলানোর জন্য bdapps-এর দেওয়া গ্রাহক পরিচয় সার্ভারে থাকে।"
			: "",
	]
		.filter(Boolean)
		.join(" ");

/** Asked on the landing page and on the plan page. */
export const getCommonQuestions = (): [question: string, answer: string][] => [
	...(TicketService.canPayWith("bdapps") ? SUBSCRIPTION_QUESTIONS : []),
	[
		"এটা শেষ করলে কি পাস নিশ্চিত?",
		"না, কেউ সেটা নিশ্চিত করতে পারে না। কোর্সের শব্দ আর অনুশীলন Goethe A1-এর কাঠামো ধরে সাজানো, আর মক পরীক্ষায় বুঝবেন আপনি কতটা তৈরি।",
	],
	["উচ্চারণগুলো কার?", "কম্পিউটারে তৈরি কণ্ঠ, কোনো শিক্ষকের রেকর্ডিং নয়।"],
	["আমার তথ্য কোথায় থাকে?", privacyAnswer()],
	[
		"Goethe-Institut কি এর সঙ্গে যুক্ত?",
		"না। এটি আলাদা একটি উদ্যোগ। পরীক্ষার কাঠামো অনুসরণ করা হয়েছে, কিন্তু সব প্রশ্ন আমাদের নিজেদের লেখা।",
	],
];
