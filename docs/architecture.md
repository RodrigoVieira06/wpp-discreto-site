# Architecture

Astro prerenders the landing page to static HTML. TypeScript handles the site appearance, active navigation and bounded background motion; SCSS supplies the brand and visual styles on top of the provided design system. No React hydration, server, database or API is needed.

| Path | Responsibility |
| --- | --- |
| src/pages | Static routes |
| src/layouts | Document, metadata and script loading |
| src/components | Install action and interactive product frame |
| src/lib | Testable appearance rules and verified product links |
| src/scripts | DOM interaction and local appearance preference |
| src/styles | Brand tokens and page/product visuals |
| public/brand | Approved artwork |
| public/product | Product images copied/cropped from the extension's approved store assets |
| public/design-kit | Unmodified assets supplied by design-taste-frontend |
| public/fonts | Local Onest variable font and its OFL license |
| tests | Jest behavior tests |

Only the website theme is persisted locally, under wpp-site-theme. Storage errors fall back to an in-memory selection. The carousel uses local product captures and never contacts WhatsApp or saves conversation names. The download action opens the verified Chrome Web Store listing, not a fabricated installation flow.

## Search metadata

The shared Page layout renders canonical and social metadata and JSON-LD in static HTML. astro.config.ts supplies the known public production origin with a PUBLIC_SITE_URL override. Static robots.txt and sitemap.xml routes use the same origin. Preview builds are marked noindex. Tests inspect built HTML and crawler files, including a separate preview build with a custom origin. Search Console ownership and indexing requests remain account-level operations.
