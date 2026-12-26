# Riverbend Yoga Studio

A Vite + React + TypeScript single-page site with a small Node API behind the contact and
newsletter forms. Styling is Tailwind CSS v4; design tokens live in `src/index.css` under `@theme`.

## Running it

```sh
docker compose -f docker-compose.base44.yml up -d
```

One `web` service (node:22) installs dependencies with `npm ci` and runs the Vite dev server on
host port 3000. Source edits hot-reload; dependency or Compose changes need
`docker compose -f docker-compose.base44.yml up -d --build`.

## Things that are not obvious

- `server/api.ts` is framework-agnostic and is mounted twice: by a Vite middleware plugin in dev
  (`vite.config.ts`) and by Express in production (`npm run build && npm start`). Edit the handler
  once and both paths pick it up.
- Form submissions are appended to JSON files in `$DATA_DIR` (default `./.data`; Compose mounts the
  `studio_data` volume at `/data`). Nothing else in the app is stateful.
- Fonts are bundled from `@fontsource/*` rather than fetched from Google Fonts, so typography does
  not depend on the network.
- `vite.config.ts` adds the preview proxy hostnames to `allowedHosts` only when
  `BASE44_PREVIEW_MODE === '1'`. With the flag unset, Vite keeps its default host protection.
- Photography lives in `public/images`.

## Checks

```sh
docker compose -f docker-compose.base44.yml exec -T web npm run typecheck
docker compose -f docker-compose.base44.yml exec -T web npm run build
```
