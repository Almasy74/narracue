import type { Metadata } from 'next';
import './globals.css';
import { pageMetadata, StructuredData, productGraph } from './seo';
export const metadata: Metadata = {
...pageMetadata('Narracue | Audio Description Software — Coming Soon', 'Audio description software for professionals. Write, record and prepare AD-only or mixed tracks in one workspace. Coming soon for Windows and Mac.', '/'),
icons: {
  icon: [
    { url: '/favicon.ico?v=narrative', sizes: 'any' },
    { url: '/favicon-32.png?v=narrative', type: 'image/png', sizes: '32x32' },
    { url: '/favicon.svg?v=narrative', type: 'image/svg+xml', sizes: 'any' },
  ],
  shortcut: '/favicon.ico?v=narrative',
},
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
return <html lang="en"><body><StructuredData data={productGraph}/>{children}</body></html>;
}
