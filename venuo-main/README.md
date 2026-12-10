# VENUO

Event discovery and ticketing platform starting in Bamenda, Cameroon.

## Prerequisites
- **Node.js** `>= 20.11.0`
- **pnpm** `>= 9.0.0` (`corepack enable && corepack prepare pnpm@latest --activate`)

## Quick Start (< 30 min)
```bash
cd venuo
pnpm install
cp apps/web/.env.example apps/web/.env.local
pnpm dev
```

Open `http://localhost:3000` to view the application.

## Workspace Scripts
- `pnpm dev` — Run the Next.js web app in development mode
- `pnpm build` — Build all workspace packages
- `pnpm lint` — Run ESLint across all packages
- `pnpm typecheck` — Run TypeScript strict type checking
- `pnpm test` — Run unit tests
- `pnpm format` — Format codebase with Prettier

## Documentation
- [Architecture & Package Ownership](docs/architecture.md)
