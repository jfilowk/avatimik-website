# Avatimik Website

Build the Jekyll site with Ruby 3.4 and Bundler, then publish the generated
`_site` directory to Cloudflare Workers Static Assets.

```sh
bundle install
JEKYLL_ENV=production bundle exec jekyll build
npx wrangler@4 deploy
```

Keep the root `CNAME` file while GitHub Pages serves as the fallback.
The Worker serves `avatimik.com/*` through Cloudflare's proxied apex records.
Cloudflare redirects `www` to the root domain. Keep Proton Mail DKIM records
set to DNS only.
