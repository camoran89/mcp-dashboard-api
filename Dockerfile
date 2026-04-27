# Multi-stage Dockerfile for MCP Dashboard API

# ============================================
# Stage 1: Build TypeScript application
# ============================================
FROM node:20-alpine AS builder

WORKDIR /build

COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./

RUN npm install && npm cache clean --force

COPY src ./src

RUN npm run build

# ============================================
# Stage 2: Production runtime
# ============================================
FROM node:20-alpine AS runtime

RUN apk add --no-cache bash \
    && rm -rf /var/cache/apk/*

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev --ignore-scripts && npm cache clean --force

COPY --from=builder /build/dist ./dist

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "dist/main"]
