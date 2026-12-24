# Trex Free AI Tools

Flagship Next.js directory of 58 free AI image and video tools, curated by [@Trextxxy](https://x.com/Trextxxy).

The full tool list stays on the server. Visitors see a blurred preview until they complete the follow + post-link unlock flow. After a successful `POST /api/unlock`, an HTTP-only signed cookie keeps the directory open on later visits through `GET /api/tools`.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional: set `UNLOCK_SECRET` to a long random string for HMAC cookie signing.

## Checks

```bash
npx tsc --noEmit
npm run build
```
