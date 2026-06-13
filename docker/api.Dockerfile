# Multi-stage production Dockerfile for NestJS API
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --legacy-peer-deps --omit=dev

FROM node:22-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci --legacy-peer-deps
RUN npx prisma generate --schema=libs/prisma/src/schema.prisma
RUN npx nx build api --configuration=production || npx tsc -p apps/api/tsconfig.app.json --outDir dist/apps/api

FROM node:22-alpine
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/libs/prisma/src/schema.prisma ./prisma/schema.prisma
COPY --from=builder /app/package.json ./
EXPOSE 3000
CMD ["node", "dist/apps/api/main.js"]
