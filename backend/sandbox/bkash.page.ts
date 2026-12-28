import type { ISandboxPayment } from "./bkash.interface";

/** The number that pays in the sandbox. Its last four digits bring a ticket back. */
export const SANDBOX_WALLET = "01700001234";

/** Stands in for bKash's payment page. It must not be mistaken for bKash, and it never asks for a PIN. */
export const checkoutPage = ({ amount }: ISandboxPayment) => `<!DOCTYPE html>
<html lang="bn">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>পরীক্ষার পেমেন্ট</title>
<style>
	body { font: 18px/1.5 sans-serif; max-width: 24rem; margin: 2rem auto; padding: 0 1rem; }
	button { display: block; width: 100%; margin: 0.6rem 0; padding: 0.8rem; font: inherit; }
</style>
<h1>পরীক্ষার পেমেন্ট</h1>
<p><b>এটি bKash নয়। কোনো টাকা কাটবে না।</b></p>
<p>৳${Number(amount)}, ওয়ালেট ${SANDBOX_WALLET}</p>
<form method="post">
	<button name="choice" value="pay">টাকা দিন</button>
	<button name="choice" value="cancel">বাতিল করুন</button>
	<button name="choice" value="fail">পেমেন্ট ব্যর্থ হোক</button>
	<button name="choice" value="lost">টাকা কাটুক, কিন্তু উত্তর হারিয়ে যাক</button>
</form>
</html>`;
