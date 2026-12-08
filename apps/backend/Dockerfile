# Node verzió egy helyen; a CI a repó gyökerében lévő .nvmrc-ből olvassa ugyanezt
ARG NODE_VERSION=26

# --- 1. PRUNER STAGE ---
FROM node:${NODE_VERSION}-alpine AS pruner
WORKDIR /app
RUN npm install -g turbo
COPY . .
RUN turbo prune --scope=backend --docker

# --- 2. BUILDER STAGE (DevDeps + Build) ---
FROM node:${NODE_VERSION}-alpine AS builder
WORKDIR /app
# A Node 25+ már nem tartalmazza a corepacket, ezért npm-ből telepítjük; a pnpm verzióját a package.json packageManager mezője adja
RUN npm install -g corepack@0.37.0 && corepack enable

COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm install --frozen-lockfile
COPY --from=pruner /app/out/full/ .
RUN pnpm turbo build --filter=backend...

# --- 3. INSTALLER STAGE (Csak ProdDeps) ---
# Ez az új köztes lépés kritikus a méretcsökkentéshez!
FROM node:${NODE_VERSION}-alpine AS installer
WORKDIR /app
RUN npm install -g corepack@0.37.0 && corepack enable

COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
# Itt CSAK a production dependency-ket telepítjük
RUN pnpm install --only=production --ignore-scripts --frozen-lockfile --config.node-linker=hoisted

# --- 4. RUNNER STAGE ---
FROM node:${NODE_VERSION}-alpine AS runner
WORKDIR /app

ARG APP_VERSION
ENV APP_VERSION=$APP_VERSION

# Senior tipp: dumb-init használata a Node process signal handling (SIGTERM) miatt
RUN apk add --no-cache libc6-compat dumb-init

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nodejs

# Csak a szükséges fájlokat másoljuk át rétegenként
COPY --from=installer --chown=nodejs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nodejs:nodejs /app/apps/backend/dist ./dist
# Opcionális: package.json, ha az alkalmazás olvassa futásidőben verziószám miatt
COPY --from=builder --chown=nodejs:nodejs /app/apps/backend/package.json ./package.json

USER nodejs

EXPOSE 3000
ENV NODE_ENV=production
ENV PORT=3000

# dumb-init entrypoint a tiszta leállásért
ENTRYPOINT ["/usr/bin/dumb-init", "--"]
CMD ["node", "dist/main"]
