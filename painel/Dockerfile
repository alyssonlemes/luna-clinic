# O contexto do build é a raiz do repositório (veja docker-compose.yml),
# porque o painel usa o modelo de conteúdo que fica em src/content.
FROM node:22-alpine AS deps
WORKDIR /app/painel
COPY painel/package.json painel/package-lock.json ./
RUN npm ci

FROM node:22-alpine AS builder
WORKDIR /app
COPY src/content ./src/content
COPY painel ./painel
COPY --from=deps /app/painel/node_modules ./painel/node_modules
ENV NEXT_TELEMETRY_DISABLED=1
RUN cd painel && npm run build

FROM node:22-alpine AS runner
WORKDIR /app/painel
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3010
ENV HOSTNAME=0.0.0.0
ENV UPLOAD_DIR=/dados/imagens
RUN addgroup -g 1001 -S nodejs && adduser -S -u 1001 -G nodejs nextjs \
  && mkdir -p /dados/imagens && chown -R nextjs:nodejs /dados
COPY --from=builder --chown=nextjs:nodejs /app/painel/.next/standalone /app
COPY --from=builder --chown=nextjs:nodejs /app/painel/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/painel/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/painel/scripts ./scripts
USER nextjs
EXPOSE 3010
CMD ["node", "server.js"]
