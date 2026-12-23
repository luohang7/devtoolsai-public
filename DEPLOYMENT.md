# Deploy DevToolsAI to a Linux VPS

This app is a static site. GitHub Actions builds the Docker image, pushes it to GHCR, and the VPS only pulls and restarts the container. Do not compile on the VPS.

Default public identity (override with `VITE_*` build vars):

- Site name: `DevToolsAI`
- Domain: `https://devtoolsai.dev`
- Contact: `hello@devtoolsai.dev`

The container binds **only** `127.0.0.1:8080`. Ports 80/443 stay with Nginx Proxy Manager.

## GitHub Secrets

| Secret | Required | Purpose |
| --- | --- | --- |
| `VPS_HOST` | yes | VPS hostname or IP, for example `203.0.113.10` |
| `VPS_USER` | yes | SSH user that can run Docker |
| `VPS_SSH_KEY` | yes | Private key for that user |
| `VPS_PORT` | no | SSH port. Defaults to `22` |
| `VPS_DEPLOY_PATH` | yes | Directory on the VPS that will hold `docker-compose.prod.yml`, for example `/opt/devtoolsai` |
| `GHCR_TOKEN` | yes if the GHCR package is private | Classic PAT with `read:packages`. Used by the VPS to pull the image |

`GITHUB_TOKEN` is provided automatically. The build job uses it to push `ghcr.io/<owner>/<repo>:latest` and `ghcr.io/<owner>/<repo>:<sha>` because the workflow has `packages: write`.

## GHCR pull on the VPS

The first push creates a **private** GHCR package. Private pulls need a login.

- **Private package (default):** set `GHCR_TOKEN` to a classic PAT with `read:packages`. The deploy job logs in on the VPS with `GHCR_TOKEN`, or with `GITHUB_TOKEN` if `GHCR_TOKEN` is empty. Prefer `GHCR_TOKEN`. `GITHUB_TOKEN` expires when the workflow job ends, so a later manual `docker compose pull` on the VPS would fail.
- **Public package:** set the repository variable `GHCR_PACKAGE_VISIBILITY=public`. The VPS then pulls without logging in. Anonymous pull works only after the package visibility is actually public.

The deploy job pulls the SHA tag from the build that just finished, then runs:

```sh
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d --remove-orphans
```

`docker-compose.prod.yml` requires `GHCR_IMAGE`. The workflow sets that value. There is no local compile step and no Caddy.

## GitHub Variables (optional)

Set these under Settings → Secrets and variables → Actions → Variables if you want to override the defaults:

- `VITE_SITE_NAME` (default `DevToolsAI`)
- `VITE_SITE_URL` (default `https://devtoolsai.dev`)
- `VITE_SITE_TAGLINE`
- `VITE_CONTACT_EMAIL` (default `hello@devtoolsai.dev`)
- `VITE_GA_MEASUREMENT_ID`
- `VITE_UMAMI_SCRIPT_URL`
- `VITE_UMAMI_WEBSITE_ID`
- `VITE_GSC_VERIFICATION`
- `VITE_ENABLE_ADS` (`true` to render ad slots; default off)
- `VITE_ADSENSE_CLIENT_ID`
- `GHCR_PACKAGE_VISIBILITY` (`private` or `public`; default `private`)

## First-time VPS setup

1. Install Docker Engine and the Compose plugin.
2. Create the deploy directory, for example `/opt/devtoolsai`.
3. Point the GitHub secrets at that host, user, key, and path.
4. If the GHCR package stays private, add `GHCR_TOKEN`.
5. Push to `main` or run the **Build and deploy** workflow.

## Nginx Proxy Manager

Create a Proxy Host:

- Domain Names: `devtoolsai.dev` (and `www` if you use it)
- Scheme: `http`
- Forward Hostname / IP: `127.0.0.1`
- Forward Port: `8080`
- Enable Websockets: optional, not required
- SSL: request a Let’s Encrypt certificate and force HTTPS

No Caddy or extra reverse proxy is required.

The app nginx serves prerendered HTML for `/`, the legal pages, and every tool route. Unknown paths return HTTP 404. gzip is enabled in the container. Brotli is not in the official `nginx:alpine` image; terminate brotli at Nginx Proxy Manager if you want it.

## Local production check

```sh
docker build -t devtoolsai:local .
docker run --rm -p 127.0.0.1:8080:80 devtoolsai:local
BASE_URL=http://127.0.0.1:8080 node scripts/verify-prod-http.mjs
```
