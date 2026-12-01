import type { Metadata } from 'next';
import HomeClient from '@/components/home/HomeClient';
import { siteConfig } from '@/data/siteData';
import { homepageFaqs } from '@/data/aeoData';
import { getFAQSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Anvaya Automation — AI Automation, Web Development & Growth Engineering',
  description:
    'Anvaya Automation builds autonomous AI workflows, Voice AI receptionists, custom Next.js web applications, AWS/GCP cloud infrastructure, technical SEO/GEO, and digital growth systems from Ahmedabad for global businesses.',
  keywords: siteConfig.keywords,
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    title: 'Anvaya Automation — Intelligence, refined for real business.',
    description:
      'AI automation, autonomous voice agents, custom Next.js web applications, cloud DevOps, technical SEO, and digital marketing composed into one engineering studio.',
    images: [
      {
        url: siteConfig.ogImageUrl,
        width: 1200,
        height: 630,
        alt: 'Anvaya Automation — AI Automation & Software Engineering Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anvaya Automation — Intelligence, refined for real business.',
    description:
      'AI automation, custom web applications, cloud infrastructure, and technical SEO/GEO engineered in Ahmedabad for global companies.',
    images: [siteConfig.ogImageUrl],
  },
};

export default function HomePage() {
  const faqSchema = getFAQSchema(homepageFaqs);
  const breadcrumbSchema = getBreadcrumbSchema([{ name: 'Home', url: siteConfig.url }]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <HomeClient />
    </>
  );
}
