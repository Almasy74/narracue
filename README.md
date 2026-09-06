# Narracue website

Public coming-soon website for https://narracue.com, deployed from this repository to Vercel.

## Development

Use Node.js 22 or newer, then `npm ci` and `npm run dev`.

`npm run build` creates the production Next.js build. `npm start` serves it locally.

## Search readiness

The three public pages have canonical URLs, metadata, structured data, robots.txt and a sitemap. Production allows indexing; Vercel preview deployments use noindex and disallow crawling. Windows and Mac are both coming soon.

Run `npm run test:seo` against a running server with `SEO_EXPECT_INDEXABLE=true`. Set `SEO_TEST_URL=https://narracue.com` for production checks. Google Search Console ownership verification and sitemap submission are separate account actions.

## Publishing

Vercel builds the repository root as Next.js. Pushes to main deploy to production; other branches create previews. No application secrets or database bindings are needed.

Keep narracue.com as the canonical hostname and redirect www.narracue.com to it. DNS remains with GoDaddy; preserve mail and verification records when updating web records.
