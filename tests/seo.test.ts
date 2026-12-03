import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const origin = 'https://wpp-discreto-site.vercel.app';
const output = (file: string) => readFileSync(`dist/${file}`, 'utf8');

beforeAll(() => {
  const env = { ...process.env };
  delete env.PUBLIC_SITE_URL;
  delete env.VERCEL_ENV;
  execFileSync('pnpm', ['build'], { env, stdio: 'pipe', timeout: 60000 });
}, 65000);

test('production pages expose absolute canonical and social URLs without environment setup', () => {
  for (const path of ['', 'politica-de-privacidade/']) {
    const html = output(`${path}index.html`);
    expect(html).toContain(`rel="canonical" href="${origin}/${path}"`);
    expect(html).toContain(`property="og:url" content="${origin}/${path}"`);
    expect(html).toContain(
      `property="og:image" content="${origin}/product/conversation.png"`,
    );
    expect(html).not.toContain('noindex');
  }
});

test('crawlers can discover both public routes through robots and the sitemap', () => {
  expect(output('robots.txt')).toContain(`Sitemap: ${origin}/sitemap.xml`);
  expect(output('robots.txt')).toContain('Allow: /');
  for (const path of ['/', '/politica-de-privacidade/'])
    expect(output('sitemap.xml')).toContain(`<loc>${origin}${path}</loc>`);
});

test('homepage identifies the website and actual extension without invented reviews', () => {
  const html = output('index.html');
  const scripts = [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ];
  expect(scripts.length).toBeGreaterThan(0);
  const graph = JSON.parse(scripts[0][1])['@graph'];
  expect(graph).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        '@type': 'WebSite',
        name: 'Wpp Discreto',
        url: `${origin}/`,
      }),
      expect.objectContaining({
        '@type': 'SoftwareApplication',
        downloadUrl:
          'https://chromewebstore.google.com/detail/okfikehehjcjkmfbggdlealmdmiomchn',
      }),
    ]),
  );
  expect(html).not.toContain('aggregateRating');
});

test('preview builds stay out of search and honor the configured production origin', () => {
  const directory = mkdtempSync(join(process.cwd(), '.astro', 'seo-test-'));
  try {
    execFileSync('pnpm', ['build', '--outDir', directory], {
      env: {
        ...process.env,
        PUBLIC_SITE_URL: 'https://example.com',
        VERCEL_ENV: 'preview',
        PUBLIC_GOOGLE_SITE_VERIFICATION: 'test-verification-token',
      },
      stdio: 'pipe',
      timeout: 60000,
    });
    const html = readFileSync(join(directory, 'index.html'), 'utf8');
    expect(html).toContain('noindex, nofollow');
    expect(html).toContain('rel="canonical" href="https://example.com/"');
    expect(html).toContain(
      'name="google-site-verification" content="test-verification-token"',
    );
    expect(readFileSync(join(directory, 'robots.txt'), 'utf8')).toContain(
      'Disallow: /',
    );
    expect(readFileSync(join(directory, 'sitemap.xml'), 'utf8')).toContain(
      '<loc>https://example.com/</loc>',
    );
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}, 65000);
