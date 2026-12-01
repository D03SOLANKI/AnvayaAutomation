import type { Metadata } from 'next';
import ContactClient from '@/components/contact/ContactClient';
import { siteConfig } from '@/data/siteData';
import { getBreadcrumbSchema } from '@/lib/schema';

const pageUrl = `${siteConfig.url}/contact`;

export const metadata: Metadata = {
  title: 'Contact Studio — Book a Free AI & Software Strategy Consultation',
  description:
    'Contact Anvaya Automation in Ahmedabad, India. Reach us via email, WhatsApp (+91 9313220796), or our direct inquiry form for AI automation, web apps, cloud DevOps, and SEO projects.',
  keywords: [
    'contact Anvaya Automation',
    'book AI strategy call',
    'hire AI automation agency India',
    'software development inquiry Ahmedabad',
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Contact Anvaya Automation — Start a Conversation',
    description:
      'Discuss your AI automation, custom web app, cloud infrastructure, or technical SEO/GEO goals directly with our engineering leads.',
    images: [{ url: siteConfig.ogImageUrl, width: 1200, height: 630, alt: 'Contact Anvaya Automation' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Anvaya Automation',
    description: 'Direct engineering & automation consultations within 24 hours.',
    images: [siteConfig.ogImageUrl],
  },
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Anvaya Automation',
    url: pageUrl,
    description: metadata.description,
    mainEntity: { '@id': `${siteConfig.url}/#organization` },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: siteConfig.url },
    { name: 'Contact', url: pageUrl },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactClient />
    </>
  );
}
