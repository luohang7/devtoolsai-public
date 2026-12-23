# syntax=docker/dockerfile:1

FROM node:20-bookworm AS build-stage
WORKDIR /app

ENV CI=true
ENV NPM_CONFIG_LOGLEVEL=warn

RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
# Playwright 1.32 does not officially support Debian bookworm, so --with-deps
# falls back to obsolete Ubuntu packages and fails the image build.
RUN apt-get update \
 && apt-get install -y --no-install-recommends \
    libnss3 \
    libnspr4 \
    libatk1.0-0 \
    libatk-bridge2.0-0 \
    libcups2 \
    libdrm2 \
    libxkbcommon0 \
    libxcomposite1 \
    libxdamage1 \
    libxfixes3 \
    libxrandr2 \
    libgbm1 \
    libasound2 \
    libpango-1.0-0 \
    libcairo2 \
    libatspi2.0-0 \
    fonts-liberation \
    fonts-unifont \
 && rm -rf /var/lib/apt/lists/* \
 && pnpm exec playwright install chromium

COPY . .

ARG VITE_SITE_NAME=DevToolsAI
ARG VITE_SITE_URL=https://devtoolsai.dev
ARG VITE_SITE_TAGLINE="Fast, Private Developer & AI Utility Tools"
ARG VITE_CONTACT_EMAIL=hello@devtoolsai.dev
ARG VITE_GA_MEASUREMENT_ID=
ARG VITE_UMAMI_SCRIPT_URL=
ARG VITE_UMAMI_WEBSITE_ID=
ARG VITE_GSC_VERIFICATION=
ARG VITE_ENABLE_ADS=false
ARG VITE_ADSENSE_CLIENT_ID=

ENV VITE_SITE_NAME=$VITE_SITE_NAME
ENV VITE_SITE_URL=$VITE_SITE_URL
ENV VITE_SITE_TAGLINE=$VITE_SITE_TAGLINE
ENV VITE_CONTACT_EMAIL=$VITE_CONTACT_EMAIL
ENV VITE_GA_MEASUREMENT_ID=$VITE_GA_MEASUREMENT_ID
ENV VITE_UMAMI_SCRIPT_URL=$VITE_UMAMI_SCRIPT_URL
ENV VITE_UMAMI_WEBSITE_ID=$VITE_UMAMI_WEBSITE_ID
ENV VITE_GSC_VERIFICATION=$VITE_GSC_VERIFICATION
ENV VITE_ENABLE_ADS=$VITE_ENABLE_ADS
ENV VITE_ADSENSE_CLIENT_ID=$VITE_ADSENSE_CLIENT_ID

RUN pnpm build

FROM nginx:alpine AS production-stage
COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY nginx-headers.conf /etc/nginx/devtoolsai-headers.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
