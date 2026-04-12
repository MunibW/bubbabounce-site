# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Bubba Bounce (`artifacts/bubba-bounce`)
- **Type**: react-vite (frontend-only, no backend)
- **Preview path**: `/`
- **Description**: Full landing page for Bubba Bounce bouncy castle rental business
- **Features**:
  - Hero section with Bubba elephant logo (transparent PNG)
  - Gallery with 4 real event photos
  - 3 inflatable products with real dimensions
  - 3 packages (Basic, Standard, Premium) — no pricing shown
  - Inquiry/quote form (number of kids, location, date, hours, name, email, phone, requests)
  - Why Choose Us section
  - Footer
- **Key files**: `src/pages/Home.tsx`, `src/index.css`, `src/App.tsx`
- **Assets**: All real photos and logo in `attached_assets/`; transparent logo at `attached_assets/bubba_logo_transparent.png`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
