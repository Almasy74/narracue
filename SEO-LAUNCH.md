# Narracue SEO and AI-search readiness

Prepared 6 September 2026. This repository is the Vercel release of the coming-soon teaser. Search Console submission is a separate account action.

## Implemented

- Unique English titles and descriptions for all three pages.
- Canonicals and Open Graph URLs consistently target https://narracue.com.
- Organization, WebSite and SoftwareApplication entities in server-rendered JSON-LD; breadcrumb markup on secondary pages.
- Windows and macOS are planned platforms in structured data. Both are explicitly coming soon in visible copy; store and download URLs are omitted. No invented price, rating, testimonial, certification or speed claim.
- A linked product guide answers eleven purchasing/workflow questions using existing product capabilities, including optional AI and separate AD-only delivery.
- Home and delivery copy distinguish mixed and separate timed audio outputs.
- Server-rendered text, one H1 per page, English language declaration, accessible image descriptions, and internal links.
- /robots.txt and /sitemap.xml routes. Search crawler access and page index directives share one launch gate in app/seo.tsx.
- The teaser release enables index/follow metadata and an allow-crawl robots file. Vercel preview deployments use noindex/nofollow and disallow crawling based on VERCEL_ENV. Production allows indexing.
- Existing compressed WebP imagery and user-initiated video playback preserved. No tracking scripts, heavy SEO libraries or additional generated imagery added.

## Search intent and page ownership

These are editorial targeting choices, not measured search-volume estimates.

| Page | Main intent | Supporting questions |
| --- | --- | --- |
| / | Narracue; professional audio description software | What does it do? Why use it? Where can I get it? |
| /audio-description-software | Audio description workflow and product evaluation | Editable blocks, optional AI drafting, own voice, synthetic narration, review, Windows/Mac, pricing source |
| /export-delivery | Audio description export and delivery | WAV/MP3, AD-only timed track, mixed audio, SRT/WebVTT, loudness, cinema requirements |

The guide explains actual Narracue workflows rather than making multiple near-duplicate keyword pages. Keep the product name, publisher name and availability consistent across the site, Microsoft Store and future public profiles.

## Required at public launch

1. Connect narracue.com and confirm public HTTPS access without login. Choose the non-www domain as primary; redirect www and HTTP to the same canonical HTTPS URLs at the hosting/domain layer. Do not redirect unavailable paths to the home page.
2. The teaser allows indexing except when VERCEL_ENV is preview. Verify this is the public production deployment. Any separate accessible staging copy must retain noindex and its existing access controls. Canonical tags alone are not a substitute for staging isolation.
3. Confirm production returns 200 for all sitemap URLs, 404 for a nonexistent URL, the correct canonical on each page, no noindex in HTML or X-Robots-Tag headers, and an allow-crawl robots file. Check host/firewall rules do not challenge Googlebot, Bingbot or OAI-SearchBot. Do not weaken authentication on unrelated resources.
4. Run `node scripts/verify-seo.mjs` against the local preview before release. For live checks set SEO_TEST_URL=https://narracue.com and SEO_EXPECT_INDEXABLE=true. Set SEO_EXPECT_INDEXABLE=true for local teaser checks too. This tests HTTP status, distinct metadata, canonical URLs, H1 count, JSON-LD parsing, server-rendered content, internal page links, robots rules, sitemap URLs and real 404s. It is not a browser performance or external rich-results test.
5. Verify ownership in Google Search Console and Bing Webmaster Tools, using a real verification token supplied by the chosen service. Submit https://narracue.com/sitemap.xml. Use URL Inspection for the three pages and request indexing where available. These account/DNS actions are not yet performed.
6. Run Google's Rich Results Test and Schema.org Validator on the public pages. Basic software entity markup is truthful, but Google software rich-result eligibility requires additional data such as price and rating/review; do not fabricate those fields to clear warnings. No FAQ rich-result eligibility is claimed.
7. Measure mobile and desktop performance with PageSpeed Insights after launch, particularly LCP, INP and CLS. No Lighthouse score or Core Web Vitals result has been claimed in this work. Review the video download delay and transfer size on slower mobile connections.
8. Add narracue.com to the Microsoft Store website field and legitimate publisher/product profiles. Publish accurate support/contact information and relevant purchase/privacy documentation when available. Obtain permission before publishing customer quotations or case studies.

## AI search

Clear visible answers, crawlable pages and verifiable product facts are the foundation. OAI-SearchBot is explicitly allowed in the launch robots policy. GPTBot (model training) is a separate control; no special training permission is required for ChatGPT search. The launch policy's wildcard currently allows other crawlers too; review training preferences independently if desired.

No llms.txt, hidden keyword text, fake reviews or invented structured data were added. Google does not use llms.txt as a ranking mechanism and says no special AI schema is needed. Structured data helps describe the product but does not guarantee ranking, rich results or AI citations.

## After launch

- Record the launch date and baseline indexed pages in Search Console and Bing Webmaster Tools.
- Review indexing, branded/non-branded impressions, relevant queries and clicks after 2–4 weeks, then monthly. Low volume is expected for a specialist product; use actual query data to refine wording.
- Periodically check a fixed set of realistic English questions in search and AI-search products. Record date, question and cited URL; answers vary and one result is not a stable ranking metric.
- Useful questions include: “audio description software for Windows”, “can Narracue export an AD-only track?”, “does Narracue require AI?” and “audio description software with voice recording”.
- Build real evidence: an end-to-end demonstration, a documented project with measured time savings, and approved professional feedback. Avoid numeric productivity claims until measured.
- Update Windows and Mac availability, pricing references and feature descriptions when the product changes. Add each genuinely useful new public page to publicPaths in app/seo.tsx.

## Official references

- Google AI-search guidance: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google SoftwareApplication structured data: https://developers.google.com/search/docs/appearance/structured-data/software-app
- Google sitemap guidance: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- OpenAI search and training crawler controls: https://developers.openai.com/api/docs/bots

## Coming-soon teaser — 6 September 2026

The existing hero and voiceover video are preserved. Both platform badges say Coming soon, all purchase prompts and store links have been removed, and the FAQ states that no release date or pricing has been announced. SEO checks pass for all three routes. The Vercel release uses this GitHub repository. Confirm domain connection and production checks at deployment; Search Console submission remains a separate step. Indexing has not been claimed.
