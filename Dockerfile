# The course and the backend together, to try the whole app: docker compose up
# To run only the backend on a server, use backend/Dockerfile.
FROM node:24-slim

# Prisma's migration engine needs OpenSSL
RUN apt-get update && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/* \
    && mkdir /app && chown node:node /app

USER node
WORKDIR /app

COPY --chown=node:node frontend/package*.json frontend/
COPY --chown=node:node backend/package*.json backend/
RUN npm ci --prefix frontend && npm ci --prefix backend

COPY --chown=node:node backend backend
RUN cd backend && npx prisma generate

COPY --chown=node:node frontend frontend

ENV IN_DOCKER=true
WORKDIR /app/backend
CMD ["node", "--import", "tsx", "sandbox/index.ts"]
