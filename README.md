# yasinrofcanin.com

Academic website of Professor Yasin Rofcanin: a seven-page Astro site shipped as a static build and served by an nginx container on the droplet.

## Architecture

```mermaid
flowchart LR
    pages[src/pages: one file per page] --> layout[src/layouts/base-layout.astro]
    components[src/components] --> pages
    assets[src/assets photographs] -->|astro:assets| pages
    pubs[src/lib/publications.ts] --> research[Research page]
    pages -->|astro build| dist[dist/ static files]
    dist -->|Kamal image| nginx[nginx on the droplet]
    visitor[Visitor] -->|Cloudflare Tunnel| nginx
```

The pages are Home, About, Research, Leadership, Speaking, Perspectives and Contact, plus a 404 page. They share one layout with the header, the contact band and the footer. Everything is built to static files, with no server runtime. Each photograph is imported by the page that shows it, so `astro:assets` emits it in responsive WebP sizes with a hashed name under `/_astro/`, and it deploys and rolls back with the site.

- The design is the editorial redesign the professor approved (version 14). It is rebuilt with Tailwind; the palette and the type scale live in `src/styles/global.css`. Gelasio and Arimo are self-hosted through Astro's font API: they share the metrics of the design's Georgia and Arial, so the layout is the same on every platform.
- The publication archive on the Research page comes from `src/lib/publications.ts`. A small script filters it by text, year and theme, using the same tested `matches` function the build uses. To add a publication, append it to that list.
- Astro generates the Content-Security-Policy (`security.csp` in `astro.config.ts`) with hashes of every script and style, into a meta tag. HSTS, `frame-ancestors` and `nosniff` cannot live in a meta tag, so they are set in `nginx.conf`. A new third-party origin has to be added to the CSP; Cloudflare Web Analytics is already allowed.
- The repository was reconstructed on 2026-07-25: the site had been deployed to Vercel from the CLI and never connected to git, so the source was pulled back out of the production deployment through the Vercel files API and verified against the live page, identical to the character.

## Getting started

Requires Docker only.

```sh
docker compose up --watch
```

This installs the dependencies inside the container and serves the site on http://localhost:4321 with hot reload; changing `package.json` or `bun.lock` restarts it. The first run also installs the lefthook hooks of [`@jubstaa/config`](https://github.com/Jubstaaa/configs), which run in the container: ESLint and Prettier on the staged files before each commit, and `typecheck` before each push. If they are missing, install them with `docker compose run --rm dev bunx lefthook install`.

To add or replace a photograph, put the file in `src/assets`, import it on the page that shows it and render it with `Image`.

## Development

```sh
docker compose run --rm dev bun run verify
```

`verify` runs format check, lint, typecheck, test, knip, jscpd, depcruise and build, in the order of the CI quality gate. Each step is also its own script, for example `docker compose run --rm dev bun run lint`. `tests/build-output.test.ts` builds the site and checks the real HTML of every page: one `h1`, images served from the site with alt text, the current menu entry, internal links that resolve, and the CSP. Lighthouse and the Playwright smoke test need browsers and run in CI on pull requests that change the site.

## Deployment

The site ships as an image: the `Dockerfile` builds `dist/` with Bun and copies it into an unprivileged nginx (`nginx.conf`: hashed `/_astro/` cached for a year, HTML revalidated, the security headers on every response, `/404.html` for missing pages, `/up` for health checks). Pull requests build, scan, push and attest the image under its git tree hash; after the squash merge, the Deploy workflow runs CI again and then the reusable `kamal-deploy` workflow of [deploy-actions](https://github.com/Jubstaaa/deploy-actions), which verifies that image's provenance, tags it with the main commit SHA and deploys it with [Kamal 2](https://kamal-deploy.org) (`config/deploy.yml`). A commit that changes nothing the image is built from, such as a workflow or README change, deploys nothing. Kamal starts the new container next to the old one and moves kamal-proxy, which the Cloudflare Tunnel reaches, once `/up` answers. Cloudflare caches the HTML at the edge until the next release: after a healthy deploy the `kamal` action purges `yasinrofcanin.com` (`CLOUDFLARE_PURGE_TOKEN` in the Production environment). Pull requests that change the site also run Lighthouse CI and a Playwright smoke test of the local build in Chromium, Firefox and WebKit at desktop and mobile sizes; after a release the same smoke test runs against https://yasinrofcanin.com.

To roll back, run the Deploy workflow with an older commit SHA on main as `version`; its image must carry a provenance attestation from that commit.

## License

[MIT](LICENSE)
