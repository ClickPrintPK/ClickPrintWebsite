# ClickPrint website

React 19 and Vite website for [clickprint.pk](https://clickprint.pk/), served through Cloudflare Workers static assets.

## Develop and verify

```sh
npm ci
npm run dev
```

Before publishing changes:

```sh
npm run lint
npm run build
npm run check:seo
```

The build prerenders `/`, `/register`, `/contact`, `/privacy`, `/terms`, and `/refund` into `dist/*.html`, plus `dist/404.html`. Each public page contains its content and metadata before JavaScript runs. `dist-ssr/` is the temporary Node renderer; both output directories are ignored by Git.

Use Cloudflare's preview to check actual asset routing and HTTP status codes:

```sh
npm run preview
```

With that server running, use another terminal:

```sh
npm run check:seo -- http://127.0.0.1:8787
```

Use the address printed by Wrangler if it selects a different port. Public routes should return 200, while unknown URLs should return the custom page with HTTP 404. Routes are case-sensitive. Canonical URLs use HTTPS, the `clickprint.pk` host, and no trailing slash except `/`; Cloudflare removes trailing slashes from page URLs.

## Maintain SEO files

- `src/routes.ts` defines public routes, page titles, and descriptions. `src/components/PageMetadata.tsx` renders canonical, social, and robots metadata.
- When adding or removing a public route, update `public/sitemap.xml` as well. List canonical URLs only. Add `lastmod` only if maintained accurately.
- `public/robots.txt` allows crawling and points to the sitemap.
- `index.html` contains Organization JSON-LD and font links. Keep business contact details accurate. Brand assets have stable URLs: `/logo.png`, `/favicon.ico`, and `/favicon.png`.

## Publish and submit

`npm run deploy` rebuilds and publishes through Wrangler using the configured Cloudflare account. These source changes do not publish themselves.

After deployment, run `npm run check:seo -- https://clickprint.pk` and confirm [robots.txt](https://clickprint.pk/robots.txt) and [sitemap.xml](https://clickprint.pk/sitemap.xml) are accessible.

1. In the verified Google Search Console property, open **Sitemaps** and submit `https://clickprint.pk/sitemap.xml`. Check its processing status in the [Sitemaps report](https://support.google.com/webmasters/answer/7451001).
2. Inspect the home, register, and contact URLs with **URL Inspection**, run a live test, and request indexing after deployment. Google's [recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) explains this process.
3. In [Bing Webmaster Tools](https://www.bing.com/webmasters/), [import the verified property from Google Search Console](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b) or verify it directly. Confirm the same sitemap appears under **Sitemaps**, submitting it if absent. See [Bing's sitemap guidance](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed).

Monitor indexing errors and search performance after publishing. Sitemap submission and technical improvements support discovery; indexing and rankings remain search-engine decisions.
