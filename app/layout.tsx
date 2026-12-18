import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CtaPopup from '@/components/CtaPopup';
import FloatingCta from '@/components/FloatingCta';
import StickyBar from '@/components/StickyBar';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';
import { graph, personSchema, businessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Nawab Khan | SEO Specialist for Newport, Wales',
    template: '%s | Nawab Khan',
  },
  description: SITE.description,
  alternates: { canonical: '/', types: { 'application/rss+xml': '/feed.xml' } },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: SITE.brand,
    title: 'Nawab Khan | SEO Specialist for Newport, Wales',
    description: SITE.description,
    url: SITE.url,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { 'max-snippet': -1, 'max-image-preview': 'large' } },
  authors: [{ name: SITE.name }],
  // Add your Search Console verification token after deploying:
  // verification: { google: 'YOUR_TOKEN' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0B1B3A' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" >
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        <JsonLd data={graph(personSchema(), businessSchema(), { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: SITE.url, name: SITE.brand, inLanguage: 'en-GB' })} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyBar />
        <CtaPopup />
        <FloatingCta />
      </body>
    </html>
  );
}
