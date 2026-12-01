import type { Metadata } from 'next';
import BlogClient from '@/components/blog/BlogClient';
import { siteConfig } from '@/data/siteData';
import { blogsData } from '@/data/blogsData';
import { getBreadcrumbSchema, parseMonthYearToIso } from '@/lib/schema';

const pageUrl = `${siteConfig.url}/blog`;

export const metadata: Metadata = {
  title: 'Blog & Engineering Dispatches — AI Automation, SEO & Cloud Architecture',
  description:
    'Technical essays and actionable blueprints on deterministic AI agents, Voice AI telephony, Next.js web engineering, AWS/GCP cloud cost optimization, and Core Web Vitals SEO by Yash Prajapati.',
  keywords: [
    'AI automation blog',
    'deterministic AI agents architecture',
    'Core Web Vitals SEO checklist 2026',
    'AWS GCP cloud cost optimization',
    'Voice AI healthcare telephony',
    'Anvaya Automation blog',
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Insights & Engineering Dispatches | Anvaya Automation',
    description:
      'Practical engineering essays on AI automation, Voice AI, FastAPI cloud architecture, and technical SEO.',
    images: [{ url: siteConfig.ogImageUrl, width: 1200, height: 630, alt: 'Anvaya Automation Blog' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights & Engineering Dispatches | Anvaya Automation',
    description: 'Engineering essays on AI agents, Next.js, Cloud DevOps, and technical SEO.',
    images: [siteConfig.ogImageUrl],
  },
};

export default function BlogHubPage() {
  const blogCollectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Anvaya Automation Dispatches & Blog',
    url: pageUrl,
    description: metadata.description,
    publisher: { '@id': `${siteConfig.url}/#organization` },
    blogPost: blogsData.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${siteConfig.url}/blog/${post.slug}`,
      datePublished: parseMonthYearToIso(post.date),
      author: {
        '@type': 'Person',
        name: post.author.name,
      },
    })),
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: siteConfig.url },
    { name: 'Blog', url: pageUrl },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogCollectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogClient />
    </>
  );
}
