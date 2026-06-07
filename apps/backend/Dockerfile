FROM node:24.15-alpine AS build

WORKDIR /workspace
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/backend/package.json apps/backend/package.json
COPY apps/backend apps/backend
RUN pnpm install --frozen-lockfile --ignore-scripts

RUN pnpm --filter @template/backend build

FROM node:24.15-alpine AS runtime

WORKDIR /workspace
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY apps/backend/package.json apps/backend/package.json
COPY apps/backend/prisma apps/backend/prisma
COPY apps/backend/prisma.config.ts apps/backend/prisma.config.ts
RUN pnpm install --filter @template/backend --prod --frozen-lockfile --ignore-scripts

COPY --from=build /workspace/apps/backend/dist apps/backend/dist

EXPOSE 3000
CMD ["sh", "-c", "pnpm --filter @template/backend prisma:migrate:deploy && pnpm --filter @template/backend start"]
