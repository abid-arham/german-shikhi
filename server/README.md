# Taking payments

The course is free for everyone until `ways` in `pay.js` is filled in. After that, the first lesson and the first story episode stay free, and the rest needs a ticket.

| Way | What the learner pays | Renewal | Phones |
|---|---|---|---|
| `bkash` | ৳150 once | None. They buy 30 more days when they want, and days left are kept | The same ticket can be opened 5 times, with the TrxID and the last 4 digits of the wallet number |
| `bdapps` | ৳5 a day from the phone balance | Daily, until they stop it on the plan page or by SMS | The subscribed number |
| a gift link | nothing | None | Anyone with the link |

## Try it without a merchant account

```bash
npm run dev:pay   # needs Node 24 or later
```

Open http://localhost:8001/#plan and buy a ticket. The site and the payment server are the real ones, with the lock on. bKash is replaced by a test page where you choose what happens: paid, cancelled, failed, or paid but the answer got lost. To bring a ticket back, use its TrxID and `1234`.

Nothing is saved, so a restart begins without payments. The live site isn't affected. This doesn't show whether bKash itself accepts our calls; that needs the sandbox (step 5 below).

### See bKash's real payment page

bKash runs a public demo shop, no account needed: https://merchantdemo.sandbox.bka.sh/tokenized-checkout/version/v2

Choose **Checkout Only**, write anything in Payer Reference and press **Pay With bKash**. The payment page opens by itself in a new tab after a few seconds; opening it twice makes bKash refuse it. The test wallet, OTP and PIN are printed on the demo page. Never use a real PIN there. It's the same product and version as ours, but it's bKash's shop, so it can't open a ticket in our app.

## Give someone the course

For checkers, testers, or someone who paid you in another way:

```bash
node --env-file=$HOME/.config/german-shikhi/pay.env server/pay.js gift 30
```

It prints a link that opens the course for 30 days. No server is needed. Don't post a gift link publicly: everyone who opens it gets the course, and it can't be taken back.

## Start selling

1. **Get the accounts.** bKash: a merchant account with Tokenized Checkout, which gives a username, password, app key and app secret. bdapps: a Pro app with the subscription and OTP APIs at ৳5 a day, which gives an app ID and password.
2. **Get a server** that is always on, with Node 24 or later, HTTPS and a disk that survives restarts (the payments are in `pay.db`). Back that file up.
3. **Fill in the settings** in `pay.env` on that server. It must never go into this repo.

   ```
   SITE=            the course's address, ending in /
   URL=             this server's own address, without / at the end
   PAY_KEY=         the signing key
   PROXY=1          only when something in front of the server (Caddy, nginx, the host) passes requests on
   DB=              where pay.db goes (optional)
   PORT=            8080 if left out

   BKASH_URL=       https://tokenized.sandbox.bka.sh/v2/tokenized-checkout for testing; bKash gives the live one
   BKASH_USERNAME=
   BKASH_PASSWORD=
   BKASH_APP_KEY=
   BKASH_APP_SECRET=

   BDAPPS_APP_ID=
   BDAPPS_PASSWORD=
   ```

   Leave out the bKash or bdapps lines if you don't use that way.
4. **Run it:** `node --env-file=pay.env server/pay.js`
5. **Test in the bKash sandbox and with a bdapps test number** (list below), with a copy of the site that has the lock on.
6. **Turn the lock on** in `pay.js`: set `server` to the server's address and `ways` to `['bkash']`, `['bdapps']` or both. Push. To open the course again, empty `ways`.

## Not confirmed yet, because it needs the real accounts

- The bKash docs disagree on whether the sign-in is sent as it is or after the word "Bearer". The code follows their samples. One comment in `server/pay.js` marks the spot.
- Whether bKash or bdapps only accept calls from a registered server address. Ask both.
- What bdapps answers when a number is already subscribed and the learner asks for a code on a new phone.
- What bdapps calls a subscription that couldn't be charged. Anything except REGISTERED keeps the course closed.
- Whether Airtel numbers can subscribe. The app says "Robi or Airtel".
- bdapps wants to approve marketing material before it's published, and limits how Robi's name is used.

## Good to know

- **Keep the signing key.** If it's lost, tickets already sold stop working in the app as soon as a new key goes in. If it leaks, anyone can make tickets.
- **The lock is on the phone.** The course texts are public files, so someone technical can get around it. Preventing that means serving the lessons from this server and making the repo private.
- **Refunds** are made in the bKash merchant panel. A refunded ticket keeps working until it ends.
- bKash allows two sign-ins an hour. After a refused one the server waits 30 minutes, so check the settings before starting it.
