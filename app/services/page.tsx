import type { Metadata } from 'next';
import ServicesClient from '@/components/services/ServicesClient';
import { siteConfig } from '@/data/siteData';
import { servicesData } from '@/data/servicesData';
import { getBreadcrumbSchema } from '@/lib/schema';

const pageUrl = `${siteConfig.url}/services`;

export const metadata: Metadata = {
  title: 'Services — AI Automation, Web Apps, Cloud, SEO & Digital Marketing',
  description:
    'Explore Anvaya Automation services: autonomous AI agents & Voice AI, custom Next.js web applications, AWS/GCP cloud infrastructure, technical SEO/AEO/GEO, and digital growth funnels.',
  keywords: [
    'AI automation services',
    'custom web application development',
    'cloud infrastructure DevOps',
    'technical SEO AEO GEO services',
    'digital marketing funnels India',
    'Anvaya Automation services',
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Services | Anvaya Automation',
    description:
      'Five core engineering and growth disciplines built to automate operations and scale enterprise revenue.',
    images: [{ url: siteConfig.ogImageUrl, width: 1200, height: 630, alt: 'Anvaya Automation Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services | Anvaya Automation',
    description: 'AI Automation, Web Applications, Cloud Infrastructure, Technical SEO & Digital Marketing.',
    images: [siteConfig.ogImageUrl],
  },
};

export default function ServicesPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Anvaya Automation Services',
    url: pageUrl,
    description:
      'Five engineering and digital growth disciplines: AI Automation, Web Applications, Cloud Infrastructure, SEO Services, and Digital Marketing.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: servicesData.map((service, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${siteConfig.url}/services/${service.slug}`,
        name: service.title,
      })),
    },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: siteConfig.url },
    { name: 'Services', url: pageUrl },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ServicesClient />
    </>
  );
}
