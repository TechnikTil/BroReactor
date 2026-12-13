FROM node:24.16.0 AS builder
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME/bin:$PATH"
RUN npm install -g pnpm

COPY . /app

WORKDIR /app
RUN --mount=type=cache,id=pnpm,target=/pnpm/store \
	pnpm install --frozen-lockfile

RUN pnpm run build

FROM node:24.16.0-slim AS production
ENV NODE_ENV="production"
COPY --from=builder /app/dist.js /app/dist.js

WORKDIR /app
ENTRYPOINT [ "node", "dist.js" ]
