# linzer-examples-ffapp-web

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Next.js 15 App Router SSR & PWA Web Client for **Linzer Examples Full Featured Application** (**Linzer Hub**).

Orchestrated by [`linzer-examples-ffapp`](https://github.com/orlinzer/linzer-examples-ffapp) — see the [Usage & Getting Started Guide](https://github.com/orlinzer/linzer-examples-ffapp/blob/dev/docs/usage/README.md).

---

## Features (Stage 1 Walking Skeleton)

- **App Router SSR (`force-dynamic`):** Server-renders initial system metadata (`GET /api/v1/meta`) and live dependency readiness (`GET /readyz`) through `@ffapp/api-client`.
- **Zero-Flash Theme & Bi-Directional UI:** Inline pre-hydration theme script (`Dark` / `Light`) + interactive `EN` (LTR) / `HE` (RTL) switcher powered by `@ffapp/tokens`, `@ffapp/core`, and `@ffapp/ui-web`.
- **Health Endpoint:** Exposes `GET /api/health` for container readiness checks.
- **Container-Ready Build:** Configured with Next.js `output: 'standalone'`.

---

## Usage & Local Development

### Through Docker Compose (Recommended)

Boot the full stack from root `linzer-examples-ffapp` (`./run.sh start && ./run.sh seed`) and open **[https://localhost:8443](https://localhost:8443)** (same-origin Nginx TLS proxy for `/`, `/api/*`, and `/readyz`).

### Standalone Local Dev Server

With Gateway running at `http://127.0.0.1:4000`:

```sh
npm ci

GATEWAY_INTERNAL_URL="http://127.0.0.1:4000" \
NEXT_PUBLIC_API_BASE_URL="http://127.0.0.1:4000" \
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

> Note: Inside `docker-compose.yml`, `NEXT_PUBLIC_API_BASE_URL` defaults to `""` so browser requests go through Nginx on `https://localhost:8443`. When hitting direct `:3000` outside Nginx, set `NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:4000`.

### Scripts

```sh
npm run verify     # Runs typecheck + Vitest + next build
npm run start      # Runs standalone server (.next/standalone/linzer-examples-ffapp-web/server.js)
```

---

## License

This repository is licensed under the [MIT License](./LICENSE).
