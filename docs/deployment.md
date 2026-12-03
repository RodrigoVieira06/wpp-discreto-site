# Vercel deployment

Import the separate Git repository into Vercel and select the Astro framework. The committed configuration uses pnpm install --frozen-lockfile, pnpm build and dist. Use Node 24 and the pinned pnpm version. Static output requires no Vercel adapter and no backend credentials.

PUBLIC_SITE_URL overrides the production origin used for canonical URLs, social images and the sitemap. The default is the existing public deployment at https://wpp-discreto-site.vercel.app. Keep preview domains out of that production value. Review a Vercel preview, then publish production when the owner requests it. This task prepares the repository; it does not deploy publicly or change the Chrome extension's release.

GitHub Actions validates lint/types, tests and the static build. Vercel can build preview deployments from pull requests and production from main after the project is connected.


## Import settings

- Repository: RodrigoVieira06/wpp-discreto-site (public).
- Production branch: main.
- Framework preset: Astro.
- Root directory: ./ (repository root).
- Node.js version: 24.x.
- Install command: pnpm install --frozen-lockfile.
- Build command: pnpm build.
- Output directory: dist.
- Environment variable before first deployment: ENABLE_EXPERIMENTAL_COREPACK=1, so Vercel honors the packageManager version in package.json. See https://vercel.com/docs/package-managers and https://vercel.com/docs/builds/configure-a-build.
- Production metadata: set PUBLIC_SITE_URL when switching to a custom domain, then redeploy. Canonical URLs and sitemap entries must use that same production origin.

No API keys, database or extension publishing credentials are required for this static website. GitHub Actions checks the source; the owner connects and deploys the repository through Vercel.

## Search indexing

The build generates /robots.txt and /sitemap.xml for the two public routes. Page HTML includes canonical URLs, absolute social images, and WebSite/SoftwareApplication JSON-LD. Vercel preview builds use noindex and disallow crawling. Production allows crawling.

In Google Search Console, add the URL-prefix property https://wpp-discreto-site.vercel.app/. To verify ownership with an HTML tag, set PUBLIC_GOOGLE_SITE_VERIFICATION in Vercel to the supplied token, redeploy, and click Verify. Submit https://wpp-discreto-site.vercel.app/sitemap.xml under Sitemaps, then use URL Inspection on the homepage and request indexing. Repeat for a custom domain if one is adopted. Never commit Google credentials.

Inspect Page indexing and URL Inspection for Google's actual exclusion reasons. A public site: search is an incomplete diagnostic. Sitemap submission and structured data do not guarantee indexing, ranking, or a publication date.
