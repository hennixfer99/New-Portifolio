# syntax=docker/dockerfile:1
# Portfólio Next.js em produção (output "standalone").
# Build:  docker build --build-arg NEXT_PUBLIC_SITE_URL=https://seudominio.com.br -t portfolio .
# Rodar:  docker run -d -p 3000:3000 --name portfolio portfolio
# Ou simplesmente: docker compose up -d --build   (lê o .env)

ARG NODE_VERSION=22-alpine

# 1) Dependências (cache separado: só reinstala quando o package-lock mudar)
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# 2) Build
FROM node:${NODE_VERSION} AS builder
WORKDIR /app
# Endereço público do site. É embutido no build (canonical, hreflang,
# sitemap, Open Graph), por isso é argumento de build e não só variável de execução.
ARG NEXT_PUBLIC_SITE_URL
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm test && npm run build

# 3) Imagem final: só o necessário para rodar, com usuário sem privilégios
FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD wget -qO- http://127.0.0.1:3000/robots.txt >/dev/null || exit 1

# O Docker/Swarm (Easypanel, Portainer...) pode sobrescrever HOSTNAME com o
# nome do container, e aí o Next escuta só nesse endereço: o proxy e o
# healthcheck não alcançam. Forçamos 0.0.0.0 na hora de subir.
CMD ["sh", "-c", "HOSTNAME=0.0.0.0 exec node server.js"]
