# CardWise

India-first debit and credit card offer discovery and recommendation platform.

## Monorepo
- `apps/api`: NestJS REST API
- `apps/admin`: Next.js administration dashboard
- `apps/mobile`: Expo React Native Android starter
- `packages/database`: Prisma schema and seed script
- `packages/shared-types`: shared contracts
- `packages/calculation-engine`: deterministic discount calculation
- `workers/ingestion`: ingestion worker starter
- `infrastructure`: local development and deployment Compose files

## Prerequisites
- Node.js 22+
- pnpm 10+
- Docker Engine + Docker Compose

## Quick start
```bash
corepack enable
pnpm install
cp .env.example .env
docker compose up -d postgres redis
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Apps:
- API: http://localhost:3001
- Admin: http://localhost:3000
- API docs: http://localhost:3001/api/docs
- API health: http://localhost:3001/api/v1/health

The mobile app is an Expo React Native starter. Run it separately:
```bash
pnpm --filter @cardwise/mobile start
```

## Important
This is a development starter, not a production-ready financial application.
- Never collect or store full card PAN, CVV, PIN, or expiry.
- BIN lookup is only a hint; users must confirm the card variant.
- Automated extraction must not publish unverified offers as verified.
- Do not scrape sources unless access is permitted by their terms and applicable law.
- Configure real authentication, secrets, backups, rate limits, and security reviews before public deployment.

## Useful commands
```bash
pnpm dev
pnpm build
pnpm lint
pnpm typecheck
pnpm test
pnpm db:generate
pnpm db:migrate
pnpm db:seed
```
