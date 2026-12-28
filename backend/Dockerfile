FROM node:24-slim

# Prisma's migration engine needs OpenSSL
RUN apt-get update && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npx prisma generate

ENV NODE_ENV=production
EXPOSE 5000

# Apply pending migrations, then start the server.
CMD ["sh", "-c", "npx prisma migrate deploy && npx tsx src/server.ts"]
