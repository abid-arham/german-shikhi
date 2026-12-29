# Taking payments

The course is free for everyone until `VITE_PAY_WAYS` is set for the frontend. After that, the first lesson and the first story episode stay free, and the rest needs a ticket, which this server signs.

| Way | What the learner pays | Renewal | Phones |
|---|---|---|---|
| `bdapps` | ৳5.56 a day from a Robi or Cirkle phone balance, tax included | Daily, until they stop it on the plan page or by SMS | The subscribed number |
| `bkash` | ৳150 once | None. They buy 30 more days when they want, and days left are kept | The same ticket can be opened 5 times, with the TrxID and the last 4 digits of the wallet number |
| a gift link | nothing | None | Anyone with the link |

## Try it without accounts

From the project's root, with Docker running, start one of these. They can run side by side.

```bash
docker compose up   # everything in Docker, then open http://localhost:8080/#plan
npm run dev:pay     # needs npm run setup once, then open http://localhost:5173/#plan
```

The course and this server are the real ones. Stand-ins replace the rest (see `sandbox/`):

- **Robi or Cirkle:** any number starting with 018 or 016, and the code `1234`. A number ending in `000` has no balance.
- **bKash:** a test page where you choose what happens: paid, cancelled, failed, or paid but the answer got lost. To bring a ticket back, use its TrxID and `1234`.

This shows that our side works, not that bKash or bdapps accept our calls. For that, use bKash's sandbox and a bdapps test number.

### See bKash's real payment page

bKash runs a public demo shop, no account needed: https://merchantdemo.sandbox.bka.sh/tokenized-checkout/version/v2

Choose **Checkout Only**, write anything in Payer Reference and press **Pay With bKash**. The payment page opens by itself in a new tab after a few seconds; opening it twice makes bKash refuse it. The test wallet, OTP and PIN are printed on the demo page. Never use a real PIN there. It's the same product and version as ours, but it's bKash's shop, so it can't open a ticket in our app.

## Addresses

All under `/api/v1`. Answers look like `{ success, statusCode, message, data }`, refusals like `{ success: false, statusCode, code, message }`. The frontend explains each `code` in Bangla.

| Address | Takes | Gives |
|---|---|---|
| `POST /payment/create` | `ticket?` | `paymentUrl` |
| `GET /payment/callback` | bKash's `paymentID` and `status` | Sends the customer back to the course |
| `POST /payment/restore` | `trxId`, `wallet` (last 4 digits) | `ticket` |
| `POST /subscription/request-otp` | `phone` | `referenceNo` |
| `POST /subscription/verify-otp` | `referenceNo`, `otp` | `ticket` |
| `POST /subscription/refresh` | `ticket` | `status`, and a new `ticket` while it's active |
| `POST /subscription/cancel` | `ticket` | `status` |

## Work on it

```bash
npm run db:up             # starts PostgreSQL in Docker, on port 5434
cp .env.example .env      # then fill it in
npm run db:migrate        # after changing prisma/schema/
npm run dev
npm test                  # uses a database of its own
```

## Give someone the course

For checkers, testers, or someone who paid you in another way, with the real signing key in `.env`:

```bash
npm run ticket:gift -- 30
```

It prints a link that opens the course for 30 days. Don't post a gift link publicly: everyone who opens it gets the course, and it can't be taken back.

## Start selling

1. **Get the accounts.** bKash: a merchant account with Tokenized Checkout, which gives a username, password, app key and app secret. bdapps: a Pro app with the subscription and OTP APIs, which gives an app ID and password. The price approved there must match `daily_price` in `frontend/src/app/config/index.ts`. In its form, the subscription notification URL is `https://<server address>/api/v1/bdapps/subscription`. It only confirms and logs the message, since anyone could send one. The SMS and USSD addresses aren't used.
2. **Get a server** with Docker, 1 GB of memory and 2 GB of swap, and point a name such as `api.anyosys.com` at it. On it, clone this repo and run `./deploy/start.sh`. That starts the backend, a PostgreSQL database and Caddy, which gets the HTTPS certificate. To update it later: `git pull && ./deploy/start.sh`. Back the database up: it holds the payments.
3. **Fill in the settings** in `deploy/.env` on that server, which the first start makes, then run `./deploy/start.sh` again. They must never go into this repo. Leave out bKash or bdapps if you don't use it: its addresses then don't exist.
4. **Test** with bKash's sandbox (`https://tokenized.sandbox.bka.sh/v2/tokenized-checkout`) and a bdapps test number.
5. **Turn the lock on.** In the build variables of the course's Cloudflare Worker, and in the repository's Actions variables for GitHub Pages, set `VITE_API_URL` to the server's address and `VITE_PAY_WAYS` to `bkash`, `bdapps` or `bkash,bdapps`, and `VITE_TICKET_PUBLIC_KEY` to the key that `docker compose logs backend` shows in `deploy/`. Then publish again. To open the course again, empty `VITE_PAY_WAYS`.

## Not confirmed yet, because it needs the real accounts

- bKash's docs disagree on whether the sign-in is sent as it is or after the word "Bearer". The code follows their samples. A comment in `src/app/lib/bkash.ts` marks the spot.
- Whether bKash or bdapps only accept calls from a registered server address. Ask both.
- What bdapps answers when a number is already subscribed and the learner asks for a code on a new phone. The member login on the site depends on it.
- What bdapps calls a subscription that couldn't be charged. Anything except REGISTERED keeps the course closed.
- bdapps wants to approve marketing material before it's published, and limits how Robi's name is used. The site uses the names as text, without logos.

## Good to know

- **Keep the signing key.** If it's lost, tickets already sold stop working in the app as soon as a new key goes in. If it leaks, anyone can make tickets.
- **The lock is on the phone.** The course texts are public files, so someone technical can get around it. Preventing that means serving the lessons from this server and making the repo private.
- **Refunds** are made in the bKash merchant panel. A refunded ticket keeps working until it ends.
- bKash allows two sign-ins an hour. After a refused one the server waits 30 minutes, so check the settings before starting it.
- Rate limits are counted in memory, so run one copy of the server.
