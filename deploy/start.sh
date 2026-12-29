#!/bin/bash
# Starts the backend on a server, or updates it after a git pull.
# The first time, it makes deploy/.env with a new database password and ticket key.
# That file never leaves the server and never goes into the repo.
set -euo pipefail
cd "$(dirname "$0")"

docker build -t german-shikhi-backend ../backend

if [ ! -f .env ]; then
	key=$(docker run --rm german-shikhi-backend npx tsx src/scripts/createKeys.ts | sed -n 's/^TICKET_PRIVATE_KEY=//p')
	[ -n "$key" ] || { echo "Could not make a ticket key." >&2; exit 1; }
	umask 077
	cat > .env <<-END
		# Keep a copy of this file somewhere safe. Put values with a \$ in them in 'single quotes'.
		API_DOMAIN=${API_DOMAIN:-api.anyosys.com}
		FRONTEND_URL=${FRONTEND_URL:-https://germanshikhi.anyosys.com/}

		# Fixed when the database was made. Don't change it here alone.
		DB_PASSWORD=$(openssl rand -hex 24)

		# Signs the tickets. If it's lost, tickets already sold stop working.
		TICKET_PRIVATE_KEY=$key

		# bKash. Leave BKASH_BASE_URL empty to switch it off.
		BKASH_BASE_URL=
		BKASH_USERNAME=
		BKASH_PASSWORD=
		BKASH_APP_KEY=
		BKASH_APP_SECRET=

		# bdapps. Leave BDAPPS_APP_ID empty to switch it off.
		BDAPPS_APP_ID=
		BDAPPS_PASSWORD=
	END
fi

docker compose up -d --wait
docker compose ps
echo "ALL DONE"
