# Avatimik

English and Japanese static site built with Astro and TypeScript. Use Node 24 and npm.

- `npm ci` installs the locked dependencies.
- `npm run dev` starts the local site. Edit the bilingual content in `src/pages/`.
- `npm test` checks types, builds `dist/` and verifies language and contact links.
- `npm run preview` serves the production build locally.
- `npm run deploy` builds and publishes to the Cloudflare Worker on `avatimik.com/*` using an authenticated Wrangler session.

Production builds include the Cloudflare Web Analytics script in `src/Layout.astro`.
Keep `avatimik.com` set to **Enable with JS Snippet installation** in Cloudflare
to avoid loading the script twice. Use `npm run dev` for untracked local visits.

The apex DNS records must stay proxied for the Worker route. Cloudflare redirects
`www` to the apex. Leave Proton Mail DKIM records set to DNS only.
