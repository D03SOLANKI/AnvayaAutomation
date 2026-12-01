import type { Metadata } from 'next';
import AboutClient from '@/components/about/AboutClient';
import { siteConfig } from '@/data/siteData';
import { getBreadcrumbSchema } from '@/lib/schema';

const pageUrl = `${siteConfig.url}/about`;

export const metadata: Metadata = {
  title: 'About Studio — Engineering, Philosophy & Leadership',
  description:
    'Learn about Anvaya Automation, a software engineering and AI automation studio in Ahmedabad, India led by Technical Lead Yash Prajapati. Full client IP ownership and zero-data-retention AI.',
  keywords: [
    'About Anvaya Automation',
    'Yash Prajapati Anvaya Automation',
    'AI engineering studio Ahmedabad',
    'deterministic AI workflows',
    'software development company Gujarat India',
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'About Anvaya Automation — Studio Built on Clarity',
    description:
      'Replacing manual operational drag with deterministic automation, clean Next.js software architecture, and scalable growth infrastructure.',
    images: [{ url: siteConfig.ogImageUrl, width: 1200, height: 630, alt: 'About Anvaya Automation' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Anvaya Automation',
    description: 'Engineering studio headquartered in Ahmedabad, India partnering with global businesses.',
    images: [siteConfig.ogImageUrl],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Anvaya Automation',
    url: pageUrl,
    description: metadata.description,
    mainEntity: { '@id': `${siteConfig.url}/#organization` },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: siteConfig.url },
    { name: 'About', url: pageUrl },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutClient />
    </>
  );
}
