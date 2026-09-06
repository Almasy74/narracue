import { absoluteUrl, publicPaths } from '../seo';

export function GET() {
  // Stable URLs only; do not fabricate last-modified dates at request time.
  const entries = publicPaths.map(path => `<url><loc>${absoluteUrl(path)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
}
