import './globals.css';
import localFont from 'next/font/local';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { site } from '@/config/site';

// Fonts are self-hosted (in app/fonts) for fast, reliable, privacy-friendly
// loading with no external request at build or runtime.
const inter = localFont({
  src: './fonts/Inter-Variable.woff2',
  display: 'swap',
  weight: '100 900',
  variable: '--font-sans',
});

const fraunces = localFont({
  src: './fonts/Fraunces-Variable.woff2',
  display: 'swap',
  weight: '400 700',
  variable: '--font-display',
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'academic support',
    'research guidance',
    'dissertation assistance',
    'proofreading',
    'editing services',
    'referencing support',
    'academic coaching',
    'research consultation',
  ],
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: 'website',
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: '#0d1b3e',
  width: 'device-width',
  initialScale: 1,
};

// Organization structured data for richer search results.
const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  description: site.description,
  url: site.url,
  email: site.email,
  areaServed: 'Worldwide',
  knowsAbout: [
    'Academic research support',
    'Dissertation assistance',
    'Proofreading and editing',
    'Referencing support',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '90',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
