import type { Metadata } from 'next';
import ProjectsClient from '@/components/projects/ProjectsClient';
import { siteConfig } from '@/data/siteData';
import { projectsData } from '@/data/projectsData';
import { getBreadcrumbSchema } from '@/lib/schema';

const pageUrl = `${siteConfig.url}/projects`;

export const metadata: Metadata = {
  title: 'Projects & Case Studies — Production AI & Web Systems',
  description:
    'Verified production case studies by Anvaya Automation: PulseFit fitness SaaS web app (84% automated renewals), CareDial healthcare IVR system (91% autonomous call resolution), and FrontDesk AI financial voice receptionist.',
  keywords: [
    'AI automation case studies',
    'Voice AI receptionist case study',
    'healthcare IVR scheduling system',
    'Next.js web app portfolio India',
    'Anvaya Automation projects',
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: 'website',
    url: pageUrl,
    title: 'Projects & Case Studies | Anvaya Automation',
    description:
      'Explore verified deployments in Voice AI, IVR telephony automation, and high-speed Next.js web platforms.',
    images: [{ url: siteConfig.ogImageUrl, width: 1200, height: 630, alt: 'Anvaya Automation Case Studies' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects & Case Studies | Anvaya Automation',
    description: 'Verified production case studies in AI automation, Voice AI, and Next.js engineering.',
    images: [siteConfig.ogImageUrl],
  },
};

export default function ProjectsPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Anvaya Automation Case Studies',
    url: pageUrl,
    description: 'Production case studies across AI automation, telephony IVR, and custom web applications.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: projectsData.map((project, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `${siteConfig.url}/projects/${project.slug}`,
        name: project.title,
      })),
    },
  };

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: siteConfig.url },
    { name: 'Projects', url: pageUrl },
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
      <ProjectsClient />
    </>
  );
}
