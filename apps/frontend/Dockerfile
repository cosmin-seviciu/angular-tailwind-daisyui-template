FROM node:24.15-alpine AS build

WORKDIR /workspace
RUN corepack enable

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml angular.json tsconfig*.json .postcssrc.json ./
COPY apps/frontend apps/frontend
RUN pnpm install --frozen-lockfile --ignore-scripts

RUN pnpm fe:build

FROM nginx:1.29-alpine AS runtime

COPY apps/frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /workspace/dist/frontend/browser /usr/share/nginx/html

EXPOSE 80
