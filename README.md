# Angular Nest Tailwind Template

Fullstack starter template with Angular 22, Tailwind CSS v4, daisyUI, NestJS, Prisma,
Postgres, Docker, ESLint, Prettier, and Husky.

## Quick Start

```bash
corepack enable
pnpm install
docker compose up -d postgres
pnpm fe:start
```

Open `http://localhost:4200/`.

Requires Node `>=24.15.0`.

Backend health check:

```bash
pnpm be:start:dev
```

Open `http://localhost:3000/health`.

Full Docker stack:

```bash
docker compose up -d
```

Open `http://localhost:8080/`.

## Scripts

- `pnpm fe:start` - Angular dev server
- `pnpm fe:build` - Angular production build
- `pnpm fe:test` - Angular unit tests
- `pnpm fe:lint` - Angular ESLint
- `pnpm be:start:dev` - NestJS dev server
- `pnpm be:build` - Prisma generate + NestJS build
- `pnpm db:generate` - Generate Prisma client
- `pnpm db:migrate:dev` - Create/apply local Prisma migrations
- `pnpm db:migrate:deploy` - Apply migrations in deploy environments
- `pnpm build` - Frontend and backend builds
- `pnpm check` - Lint + Prettier check
- `pnpm check:build` - Check + full build

## Structure

```text
apps/
  frontend/
    src/
      app/
        features/
        components/
        directives/
        pipes/
        services/
      styles.css
    public/
    Dockerfile
    nginx.conf
  backend/
    src/
      config/
      database/
      app.module.ts
      health.controller.ts
      main.ts
    prisma/
    Dockerfile
docker-compose.yml
docker-compose.prod.yml
Caddyfile
```

## Frontend

- Angular 22 standalone components
- Tailwind CSS v4 + daisyUI via `apps/frontend/src/styles.css`
- Theme switch updates `data-theme` on `<html>`
- daisyUI notes live in `daisy-doc.md`
- Path aliases:
  - `@app/*`
  - `@features/*`
  - `@components/*`
  - `@directives/*`
  - `@pipes/*`
  - `@services/*`

Feature rule: each feature folder includes `services/` and `domain/` with `index.ts` barrels.

## Backend

- NestJS 11
- Prisma 7 with Postgres
- `GET /health`
- Basic CORS, security headers, `trust proxy`, and production env validation
- Prisma schema starts at `apps/backend/prisma/schema.prisma`

## Docker

Local stack:

```bash
docker compose up -d
docker compose ps
docker compose logs api --tail=100
docker compose down
```

Production stack:

```bash
cp .env.production.example .env.production
docker compose --env-file .env.production -f docker-compose.prod.yml up -d --build
```

Production uses Caddy for HTTPS, Nginx for the Angular app and `/api` proxy, a NestJS API
container that runs Prisma migrations before startup, and Postgres with health checks.

## Pre-commit

Husky + lint-staged:

- Runs `eslint --fix` on staged `apps/frontend/src/**/*.{ts,html}`
- Runs `prettier --write` on common file types

## Notes

- Package manager: pnpm (`packageManager` in `package.json`)
- Strict TypeScript is enabled
- Run `pnpm check` for meaningful changes
- Run `pnpm check:build` when build behavior changes
