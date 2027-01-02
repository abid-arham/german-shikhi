# Taking payments

The whole course needs a ticket, which this server signs. Until `VITE_PAY_WAYS` is set for the frontend, nobody can sign up, and only a gift link opens the course.

| Way | What the learner pays | Renewal | Phones |
|---|---|---|---|
| `bdapps` | ৳5.56 a day from a Robi or Cirkle phone balance, tax included | Daily, until they stop it on the plan page or by SMS | The subscribed number |
| a gift link | nothing | None | Anyone with the link |

## Try it without accounts

From the project's root, with Docker running, start one of these. They can run side by side.

```bash
docker compose up   # everything in Docker, then open http://localhost:8080/#plan
npm run dev:pay     # needs npm run setup once, then open http://localhost:5173/#plan
```

The course and this server are the real ones. A stand-in replaces bdapps (see `sandbox/`). Use any number starting with 018 or 016, and the code `1234`. A number ending in `000` has no balance.

This shows that our side works, not that bdapps accepts our calls. For that, use a bdapps test number.

## Addresses

All under `/api/v1`. Answers look like `{ success, statusCode, message, data }`, refusals like `{ success: false, statusCode, code, message }`. The frontend explains each `code` in Bangla.

| Address | Takes | Gives |
|---|---|---|
| `POST /subscription/request-otp` | `phone` | `referenceNo` |
| `POST /subscription/verify-otp` | `referenceNo`, `otp` | `ticket` |
| `POST /subscription/refresh` | `ticket` | `status`, and a new `ticket` while it's active |
| `POST /subscription/logout` | `ticket` | nothing. Only this device is logged out, the subscription goes on |
| `POST /subscription/cancel` | `ticket` | `status` |

A number can be logged in on two devices. One more login takes the place of the earliest, whose next `refresh` or `cancel` gets the code `logged-out`. Without internet its ticket lasts up to 7 days. Only a random id for each login is kept. The test number has no limit.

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

1. **Get the account.** bdapps: a Pro app with the subscription and OTP APIs, which gives an app ID and password. The price approved there must match `daily_price` in `frontend/src/app/config/index.ts`. In its form, the subscription notification URL is `https://<server address>/api/v1/bdapps/subscription`. It only confirms and logs the message, since anyone could send one. The SMS, USSD and CaaS addresses are `…/api/v1/bdapps/sms`, `…/ussd` and `…/caas`. The course uses none of them, so they only confirm and keep nothing.
2. **Get a server** with Docker, 1 GB of memory and 2 GB of swap, and point a name such as `api.anyosys.com` at it. On it, clone this repo and run `./deploy/start.sh`. That starts the backend, a PostgreSQL database and Caddy, which gets the HTTPS certificate. To update it later: `git pull && ./deploy/start.sh`. Back the database up: it holds the subscribers.
3. **Fill in the settings** in `deploy/.env` on that server, which the first start makes, then run `./deploy/start.sh` again. They must never go into this repo. Until `BDAPPS_APP_ID` is set, every number gets the answer `not-yet`, except the test number.
4. **Test.** `TEST_PHONE` and `TEST_OTP` in `deploy/.env` make one number log in with a fixed code, without an SMS or a charge, also before bdapps' login is set. Keep both out of this repo: whoever knows them has the course for free. Empty them to switch it off, which also ends its tickets at the next daily check. Then test with a bdapps test number.
5. **Open sign-up.** The published sites already use the live server: its address and its `ticketPublicKey`, which that address shows, are in `frontend/src/app/config/index.ts`. Set `VITE_PAY_WAYS` to `bdapps` in the build variables of the course's Cloudflare Worker and in the repository's Actions variables for GitHub Pages, then publish again. That takes away the note that sign-up opens soon.

## Not confirmed yet, because it needs the real account

- Whether bdapps only accepts calls from a registered server address. Ask them.
- What bdapps answers when a number is already subscribed and the learner asks for a code on a new phone. The member login on the site depends on it.
- What bdapps calls a subscription that couldn't be charged. Anything except REGISTERED keeps the course closed.
- bdapps wants to approve marketing material before it's published, and limits how Robi's name is used. The site uses the names as text, without logos.

## Good to know

- **Keep the signing key.** If it's lost, tickets already sold stop working in the app as soon as a new key goes in. If it leaks, anyone can make tickets.
- **The lock is on the phone.** The course texts are public files, so someone technical can get around it. Preventing that means serving the lessons from this server and making the repo private.
- Rate limits are counted in memory, so run one copy of the server.
