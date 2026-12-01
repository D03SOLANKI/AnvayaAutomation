import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectDetailClient from '@/components/projects/ProjectDetailClient';
import { projectsData } from '@/data/projectsData';
import { servicesData } from '@/data/servicesData';
import { siteConfig } from '@/data/siteData';
import { getProjectDetailSchema } from '@/lib/schema';

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) {
    return { title: 'Case Study Not Found' };
  }

  const pageUrl = `${siteConfig.url}/projects/${project.slug}`;

  return {
    title: `${project.title.split(':')[0]} — Case Study (${project.client})`,
    description: project.summary,
    keywords: [
      project.title,
      project.client,
      project.serviceTag,
      ...project.techStack,
      'Anvaya Automation case study',
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title: `${project.title} | Anvaya Automation`,
      description: project.summary,
      images: [
        {
          url: project.imageUrl,
          width: 1200,
          height: 800,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | Anvaya Automation`,
      description: project.summary,
      images: [project.imageUrl],
    },
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) {
    notFound();
  }

  const relatedService =
    servicesData.find((s) => s.category === project.serviceCategory) || servicesData[0];

  const schema = getProjectDetailSchema(project);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <ProjectDetailClient project={project} relatedServiceSlug={relatedService.slug} />
    </>
  );
}
