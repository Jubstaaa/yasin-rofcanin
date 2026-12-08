# yasinrofcanin.com

Personal homepage for Yasin Rofcanin: a single-page Astro site shipped as a static build and served as plain files by the shared Caddy on the droplet.

Not to be confused with `yasin-rofcanin-site`, the separate Next.js beta at `beta.yasinrofcanin.com`. The two stay independent.

## Architecture

```mermaid
flowchart LR
    sections[src/components/sections] --> page[src/pages/index.astro]
    assets[src/assets photographs] -->|astro:assets| page
    pubs[src/lib/publications.ts] --> page
    page -->|astro build| dist[dist/ static files]
    dist -->|deploy-actions static| caddy[Shared Caddy on the droplet]
    visitor[Visitor] --> caddy
```

One page, the hero followed by one component per section, built to static files with no server runtime. Photographs are imported by the components that show them, so `astro:assets` emits them with hashed names under `/_astro/` and they deploy and roll back with the site.

- Astro generates the Content-Security-Policy (`security.csp` in `astro.config.ts`) with hashes of every script and style, into a meta tag. HSTS, `frame-ancestors` and `nosniff` cannot live in a meta tag, so they belong to the proxy. A new third-party origin has to be added to the CSP; Cloudflare Web Analytics is already allowed.
- The icon integration lists only the icons the page uses, so the build never pulls in the full Iconify catalogue.
- The repository was reconstructed on 2026-07-25: the site had been deployed to Vercel from the CLI and never connected to git, so the source was pulled back out of the production deployment through the Vercel files API and verified against the live page, identical to the character.

## Getting started

Requires Docker only.

```sh
docker compose up --watch
```

This installs the dependencies inside the container and serves the site on http://localhost:4321 with hot reload; changing `package.json` or `bun.lock` restarts it. The first run also installs the lefthook `pre-push` hook, which runs `bun run verify` in the container before every push; if the hook is missing, write it with `docker compose run --rm dev bunx lefthook install`.

To add or replace a photograph, put the file in `src/assets`, import it where it is shown and render it with `Image`.

## Development

```sh
docker compose run --rm dev bun run verify
```

`verify` runs format check, lint, typecheck, test, knip, jscpd, depcruise and build, in the order of the CI quality gate. Each step is also its own script, for example `docker compose run --rm dev bun run lint`. `tests/build-output.test.ts` builds the site and checks the real HTML. Lighthouse needs a browser and runs in CI on pull requests.

## Deployment

Pushing to `main` runs the quality gate, builds the site and ships `dist/` to `/opt/proxy/sites/yasinrofcanin` with the `static` action of [deploy-actions](https://github.com/Jubstaaa/deploy-actions): an atomic switch that goes back to the previous build if the site stops answering. Pull requests also run Lighthouse CI.

## License

[MIT](LICENSE)
