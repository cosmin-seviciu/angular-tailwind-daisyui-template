# AGENTS.md

Purpose

- This file guides agentic coding tools working in this repo.
- Keep changes aligned with the Angular + Tailwind + daisyUI frontend and NestJS + Prisma backend.

Repository Overview

- Package manager: pnpm workspaces.
- Frontend: Angular 22 standalone components, Tailwind CSS v4, daisyUI.
- Backend: NestJS 11, Prisma 7, Postgres.
- TypeScript: strict mode enabled.

Commands

- Install: `pnpm install`
- Frontend dev server: `pnpm fe:start`
- Backend dev server: `pnpm be:start:dev`
- Full local Docker stack: `docker compose up -d`
- Frontend build: `pnpm fe:build`
- Backend build: `pnpm be:build`
- Full build: `pnpm build`
- Frontend unit tests: `pnpm fe:test`
- Backend tests: `pnpm be:test`
- Lint frontend: `pnpm fe:lint`
- Format: `pnpm format`
- Format check: `pnpm format:check`
- Check: `pnpm check`
- Check + build: `pnpm check:build`

File Structure

- Frontend source root: `apps/frontend/src/`
- Frontend app root: `apps/frontend/src/app/`
- Frontend features: `apps/frontend/src/app/features/`
- Frontend services: `apps/frontend/src/app/services/`
- Frontend components: `apps/frontend/src/app/components/`
- Frontend pipes: `apps/frontend/src/app/pipes/`
- Frontend directives: `apps/frontend/src/app/directives/`
- Global styles: `apps/frontend/src/styles.css`
- Backend source root: `apps/backend/src/`
- Prisma schema: `apps/backend/prisma/schema.prisma`
- Docker entrypoints: `apps/frontend/Dockerfile`, `apps/backend/Dockerfile`

Frontend Conventions

- Prefer standalone components; use `imports` on `@Component` when needed.
- Use `inject()` inside classes, not constructor injection.
- Use signals for component/service state when appropriate.
- Always use separate template files. Do not inline templates.
- Use Angular control flow syntax: `@if`, `@for`, `@switch`.
- Keep templates declarative; move logic into component methods.
- Use path aliases:
  - `@app/*`
  - `@components/*`
  - `@directives/*`
  - `@features/*`
  - `@pipes/*`
  - `@services/*`
- Before adding reusable UI, check `apps/frontend/src/app/components/`.
- Each feature folder includes `services/` and `domain/` folders with `index.ts` barrels.

Styling Guidelines

- Use Tailwind utility classes for layout and styling.
- daisyUI is the primary UI component library.
- Prefer daisyUI component classes and radius tokens.
- Avoid introducing a second theming system.
- Theme service lives at `apps/frontend/src/app/services/theme.service.ts`.
- daisyUI notes live in `daisy-doc.md`.

Backend Conventions

- Keep modules small and explicit.
- Use `ConfigModule.forRoot({ isGlobal: true })` for env access.
- Use `PrismaService` from `apps/backend/src/database/`.
- Keep production-only env validation in `apps/backend/src/config/production-environment.ts`.
- Keep HTTP/CORS/security header helpers in `apps/backend/src/config/http-security.ts`.
- Do not add product-specific auth, storage, billing, or seed logic to the template.

TypeScript Conventions

- Strict mode is on; avoid `any`.
- Prefer explicit return types for public methods.
- Use union types for constrained values.
- Favor `readonly` for signals, constants, and injected services.
- Do not disable TypeScript checks unless required.

Testing

- Frontend specs live beside source files as `*.spec.ts`.
- Backend specs live beside source files as `*.spec.ts`.
- Keep tests focused and deterministic.

Docker

- `docker-compose.yml` is for local development.
- `docker-compose.prod.yml` is a production-ready baseline with Caddy, Nginx, API, and Postgres.
- Frontend Nginx proxies `/api` to the `api` service.
- Backend container runs Prisma migrations before startup.

What To Avoid

- Do not commit `package-lock.json`; use `pnpm-lock.yaml`.
- Do not add frontend code outside `apps/frontend/src`.
- Do not add backend source outside `apps/backend/src`.
- Do not introduce project-specific branding or domain logic into the template.
- Do not add deploy scripts tied to a specific VPS or product name.

Checklist For Changes

- Run `pnpm check` for substantial changes.
- Run `pnpm check:build` when build or Docker-related behavior changes.
- Keep README and this file in sync when structure or commands change.
