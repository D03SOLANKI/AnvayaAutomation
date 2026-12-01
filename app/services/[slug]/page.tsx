import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetailClient from '@/components/services/ServiceDetailClient';
import { servicesData } from '@/data/servicesData';
import { projectsData } from '@/data/projectsData';
import { siteConfig } from '@/data/siteData';
import { getServiceDetailSchema } from '@/lib/schema';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = servicesData.find((s) => s.slug === params.slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }

  const pageUrl = `${siteConfig.url}/services/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title: `${service.seoTitle} | Anvaya Automation`,
      description: service.seoDescription,
      images: [
        {
          url: service.imageUrl,
          width: 1200,
          height: 800,
          alt: service.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.seoTitle} | Anvaya Automation`,
      description: service.seoDescription,
      images: [service.imageUrl],
    },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const currentIndex = servicesData.findIndex((s) => s.slug === params.slug);
  if (currentIndex === -1) {
    notFound();
  }

  const service = servicesData[currentIndex];
  const nextService = servicesData[(currentIndex + 1) % servicesData.length];
  const relatedProject =
    projectsData.find((p) => p.serviceCategory === service.category) || projectsData[0];

  const schema = getServiceDetailSchema(service);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ServiceDetailClient
        service={service}
        nextService={nextService}
        relatedProject={relatedProject}
      />
    </>
  );
}
