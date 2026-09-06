import assert from 'node:assert/strict';

const base = process.env.SEO_TEST_URL || 'http://localhost:3000';
const live = process.env.SEO_EXPECT_INDEXABLE === 'true';
const paths = ['/', '/audio-description-software', '/export-delivery'];
const titles = new Set();
const descriptions = new Set();
for (const path of paths) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, `${path}: HTTP 200`);
  const html = await response.text();
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1];
  assert.ok(title && description, `${path}: title and description`);
  assert.ok(!titles.has(title) && !descriptions.has(description), `${path}: unique metadata`);
  titles.add(title); descriptions.add(description);
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, `${path}: one canonical`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1]; assert.equal(new URL(canonical).href, new URL(path, "https://narracue.com").href, `${path}: correct canonical`);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${path}: one H1`);
  assert.match(html, /<html[^>]*lang="en"/, `${path}: English language`);
  const robots = html.match(/<meta name="robots" content="([^"]+)"/i)?.[1];
  assert.ok(robots, `${path}: robots metadata`);
  assert.equal(robots.includes('noindex'), !live, `${path}: index gate`);
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
  assert.ok(graphs.some(graph => graph['@graph']?.some(node => node['@type'] === 'SoftwareApplication' && Array.isArray(node.operatingSystem) && node.operatingSystem.includes('Windows') && node.operatingSystem.includes('macOS'))), `${path}: software entity`);
  assert.ok(!html.includes('apps.microsoft.com'), `${path}: no premature store links`);
  assert.match(html, /Coming soon/, `${path}: coming soon availability`);
  if (path === '/') assert.match(html, /src="\/media\/the-harbour.mp4"/, 'Hero video preserved');
  if (path !== '/') assert.ok(graphs.some(graph => graph['@type'] === 'BreadcrumbList'), `${path}: breadcrumbs`);
  assert.ok(html.includes('AD-only'), `${path}: substantive server-rendered product content`);
  for (const link of new Set([...html.matchAll(/href="(\/[^"#?]*)(?:#[^"]*)?"/g)].map(match => match[1]).filter(href => !href.startsWith('//')))) {
    if (!paths.includes(link)) continue;
    assert.equal((await fetch(new URL(link, base))).status, 200, `Internal link ${link}`);
  }
  console.log(`PASS ${path}: metadata, canonical, headings, robots, JSON-LD, SSR content and internal links`);
}
const robotsResponse = await fetch(new URL('/robots.txt', base));
assert.equal(robotsResponse.status, 200);
const robots = await robotsResponse.text();
assert.equal(robots.includes('Disallow: /'), !live);
if (live) assert.ok(robots.includes('OAI-SearchBot') && robots.includes('https://narracue.com/sitemap.xml'));
const sitemapResponse = await fetch(new URL('/sitemap.xml', base));
assert.equal(sitemapResponse.status, 200);
assert.match(sitemapResponse.headers.get('content-type'), /xml/);
const sitemap = await sitemapResponse.text();
assert.equal((sitemap.match(/<url>/g) || []).length, paths.length);
for (const path of paths) assert.ok(sitemap.includes(`<loc>https://narracue.com${path}</loc>`));
assert.equal((await fetch(new URL('/this-page-does-not-exist', base))).status, 404);
console.log('PASS robots.txt, sitemap.xml and real 404 status');
