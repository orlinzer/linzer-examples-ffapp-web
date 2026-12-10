# Build context is root linzer-examples-ffapp directory
FROM node:24-alpine AS builder
WORKDIR /workspace

COPY linzer-examples-ffapp-shared/ ./linzer-examples-ffapp-shared/
COPY linzer-examples-ffapp-web/package*.json ./linzer-examples-ffapp-web/

RUN cd linzer-examples-ffapp-shared && npm install && npm run build
RUN cd linzer-examples-ffapp-web && npm install

COPY linzer-examples-ffapp-web/ ./linzer-examples-ffapp-web/
RUN cd linzer-examples-ffapp-web && npm run build

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup -S appgroup && adduser -S appuser -G appgroup

COPY --from=builder /workspace/linzer-examples-ffapp-web/.next/standalone ./
COPY --from=builder /workspace/linzer-examples-ffapp-web/.next/static ./linzer-examples-ffapp-web/.next/static
COPY --from=builder /workspace/linzer-examples-ffapp-web/public ./linzer-examples-ffapp-web/public

RUN chown -R appuser:appgroup /app

USER appuser
EXPOSE 3000
CMD ["node", "linzer-examples-ffapp-web/server.js"]
