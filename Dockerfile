# ---- Build Stage ----
FROM node:20-slim AS builder

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy source files
COPY . .

# Build the Vite frontend (outputs to /app/dist)
RUN npm run build

# ---- Production Stage ----
FROM node:20-slim

WORKDIR /app

# Copy only what's needed to run
COPY package*.json ./
RUN npm ci --omit=dev

# Copy built frontend and server
COPY --from=builder /app/dist ./dist
COPY server.ts ./
COPY src ./src
COPY firebase-applet-config.json ./

ENV NODE_ENV=production

# Cloud Run injects PORT (usually 8080)
EXPOSE 8080

# tsx runs TypeScript directly — no compile step needed
CMD ["npx", "tsx", "server.ts"]
