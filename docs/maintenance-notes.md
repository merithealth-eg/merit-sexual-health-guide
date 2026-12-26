# Maintenance notes

Short record of the decisions behind this repository's structure, so the next
person does not have to reverse-engineer them.

## `app.html` next to `index.html`

Both files are tracked on purpose.

- `index.html` is the static GitHub Pages entry that must stay untouched.
- `app.html` is the React app's Vite entry (`vite.config.ts` sets
  `rollupOptions.input` to it). `npm run build:app` runs the build and then
  copies `dist/app.html` over `dist/index.html`, so the published site serves
  the React app while the tracked `index.html` keeps its original content.

Deleting `app.html` breaks the build.

## Base path

`vite.config.ts` uses `base: './'` (relative asset URLs). GitHub Pages serves
the project from `/merit-sexual-health-guide/`, and relative base works there
and on any host without a rebuild. The app uses hash routing, so deep links are
`#/route`; `public/404.html` rewrites path-style links onto the hash route.

## Deploy workflow

`.github/workflows/deploy-pages.yml` runs `npm ci`, then `npm run typecheck`
(`tsc --noEmit`), then `npm run build:app`. A type error stops the deploy before
anything is published.

## Config review

`src/config/siteConfig.ts` holds only public contact data for the initiative
(the public WhatsApp/hotline number and the public X handle) plus UI copy.
`src/utils/whatsapp.ts` builds a `wa.me` link from that same number. No API
keys, tokens or private identifiers live in either file.
