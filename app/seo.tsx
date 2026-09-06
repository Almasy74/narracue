import type { Metadata } from 'next';

// Production is indexable; Vercel preview deployments stay out of search.
export const indexingEnabled = process.env.VERCEL_ENV !== 'preview';
export const siteOrigin = 'https://narracue.com';
export const publicPaths = ['/', '/audio-description-software', '/export-delivery'];
export const absoluteUrl = (path: string) => new URL(path, siteOrigin).href;

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description,
    metadataBase: new URL(siteOrigin),
    alternates: { canonical: absoluteUrl(path) },
    robots: { index: indexingEnabled, follow: indexingEnabled,
      googleBot: { index: indexingEnabled, follow: indexingEnabled, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    openGraph: { type: 'website', siteName: 'Narracue', locale: 'en_GB', title, description, url: absoluteUrl(path) },
    twitter: { card: 'summary', title, description },
  };
}

export function StructuredData({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

export const productGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': absoluteUrl('/#publisher'), name: 'Ausland Teknologi', url: siteOrigin },
    { '@type': 'WebSite', '@id': absoluteUrl('/#website'), name: 'Narracue', url: siteOrigin, inLanguage: 'en', publisher: { '@id': absoluteUrl('/#publisher') } },
    { '@type': 'SoftwareApplication', '@id': absoluteUrl('/#software'), name: 'Narracue', url: siteOrigin,
      applicationCategory: 'MultimediaApplication', operatingSystem: ['Windows', 'macOS'],
      description: 'Audio description software for professional audio describers and production teams, coming soon for Windows and Mac. Find dialogue gaps, edit timed descriptions, record or generate narration, review cues and export audio and scripts.',
      publisher: { '@id': absoluteUrl('/#publisher') },
      screenshot: absoluteUrl('/images/workspace.webp'),
      featureList: ['Automatic dialogue-gap detection with editable blocks', 'Optional editable AI drafts', 'Description timing', 'Recorded or synthetic narration', 'Adjustable audio ducking', 'Review queue', 'Mixed or AD-only timed audio and script export'] },
  ],
};

export function breadcrumbs(name: string, path: string) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Narracue', item: absoluteUrl('/') },
    { '@type': 'ListItem', position: 2, name, item: absoluteUrl(path) },
  ] };
}
