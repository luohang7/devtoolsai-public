# DevToolsAI

Fast, private developer and AI utility tools. This project is a GPL-3.0 derivative of [IT Tools](https://github.com/CorentinTh/it-tools) by Corentin Thomasset and contributors.

Default public identity:

- Name: `DevToolsAI`
- URL: `https://devtoolsai.dev`
- Contact: `hello@devtoolsai.dev`

All branding, analytics, and ads settings are overridable with `VITE_*` variables. Copy `.env.example` to `.env` for local builds.

## License and attribution

This repository keeps the original `LICENSE` (GNU GPL-3.0) and the upstream copyright notices. See `NOTICE` and the About page for attribution. Original donation and sponsorship links have been removed.

## Development

```sh
corepack enable
pnpm install
pnpm exec playwright install chromium
pnpm dev
```

## Production build

```sh
pnpm build
```

The build typechecks, bundles the SPA, prerenders static HTML for the home page, legal pages, and every tool route, then writes `dist/sitemap.xml` and `dist/robots.txt`.

## Self-host

See [DEPLOYMENT.md](./DEPLOYMENT.md) for GHCR, Docker Compose, GitHub Actions, and Nginx Proxy Manager.

```sh
docker build -t devtoolsai:local .
docker run --rm -p 127.0.0.1:8080:80 devtoolsai:local
```
