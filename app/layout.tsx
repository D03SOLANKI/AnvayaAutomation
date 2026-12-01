import type { Metadata, Viewport } from 'next';
import { Inter_Tight, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/ui/SmoothScroll';
import { FloatingCallPill } from '@/components/ui/FloatingCallPill';
import { StrategyModal } from '@/components/ui/StrategyModal';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { FirstVisitLoader } from '@/components/ui/FirstVisitLoader';
import { Analytics } from '@vercel/analytics/next';
import { siteConfig } from '@/data/siteData';
import { getGlobalEntityGraphSchema } from '@/lib/schema';

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FAF8F5',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Anvaya Automation — AI Automation, Web Development & Growth Engineering',
    template: '%s | Anvaya Automation',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: siteConfig.keywords,
  authors: [
    { name: siteConfig.founder.name, url: siteConfig.founder.linkedinUrl },
    { name: siteConfig.name, url: siteConfig.url },
  ],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: 'Technology',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    title: 'Anvaya Automation — AI Automation, Web Development & Growth Engineering',
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Anvaya Automation — Intelligence, refined for real business.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anvaya Automation — AI Automation, Web Development & Growth Engineering',
    description: siteConfig.description,
    images: [siteConfig.ogImageUrl],
  },
  icons: {
    icon: '/logos/anvaya-emblem-gold-obsidian.png',
    apple: '/logos/anvaya-emblem-gold-obsidian.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = getGlobalEntityGraphSchema();

  return (
    <html lang="en" className={`${interTight.variable} ${instrumentSerif.variable}`}>
      <head>
        <link
          rel="alternate"
          type="text/plain"
          title="Anvaya Automation LLMs.txt"
          href={`${siteConfig.url}/llms.txt`}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg text-ink antialiased selection:bg-ink selection:text-ivory">
        <FirstVisitLoader />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <FloatingCallPill />
          <StrategyModal />
        </SmoothScroll>
        <Analytics />
      </body>
    </html>
  );
}
