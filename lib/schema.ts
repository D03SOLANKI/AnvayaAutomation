import { siteConfig } from '@/data/siteData';
import { servicesData, ServiceDetail } from '@/data/servicesData';
import { ProjectItem } from '@/data/projectsData';
import { BlogPost } from '@/data/blogsData';
import { clientReviews } from '@/data/teamData';
import { FAQItem } from '@/data/aeoData';

const SITE_URL = siteConfig.url;

export function parseMonthYearToIso(dateStr: string): string {
  const monthMap: Record<string, string> = {
    Jan: '01',
    Feb: '02',
    Mar: '03',
    Apr: '04',
    May: '05',
    Jun: '06',
    Jul: '07',
    Aug: '08',
    Sep: '09',
    Oct: '10',
    Nov: '11',
    Dec: '12',
  };
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length === 2 && monthMap[parts[0]]) {
    return `${parts[1]}-${monthMap[parts[0]]}-01`;
  }
  return '2026-10-01';
}

export function getGlobalEntityGraphSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService', 'LocalBusiness'],
        '@id': `${SITE_URL}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        alternateName: siteConfig.alternateName,
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: siteConfig.logoUrl,
          width: 1024,
          height: 1024,
        },
        image: siteConfig.ogImageUrl,
        description: siteConfig.description,
        foundingDate: siteConfig.foundingDate,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        priceRange: '$$-$$$',
        address: {
          '@type': 'PostalAddress',
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.region,
          postalCode: siteConfig.location.postalCode,
          addressCountry: siteConfig.location.countryCode,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.location.latitude,
          longitude: siteConfig.location.longitude,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '10:00',
            closes: '19:00',
          },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: siteConfig.phone,
            email: siteConfig.email,
            contactType: 'sales',
            availableLanguage: ['English', 'Hindi', 'Gujarati'],
            areaServed: 'Worldwide',
          },
          {
            '@type': 'ContactPoint',
            telephone: siteConfig.secondaryPhone,
            email: siteConfig.email,
            contactType: 'technical support',
            availableLanguage: ['English', 'Hindi', 'Gujarati'],
            areaServed: 'Worldwide',
          },
        ],
        areaServed: [
          { '@type': 'City', name: 'Ahmedabad' },
          { '@type': 'State', name: 'Gujarat' },
          { '@type': 'Country', name: 'India' },
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'United Arab Emirates' },
        ],
        founder: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#founder`,
          name: siteConfig.founder.name,
          jobTitle: siteConfig.founder.jobTitle,
          sameAs: [siteConfig.founder.linkedinUrl],
          worksFor: { '@id': `${SITE_URL}/#organization` },
        },
        sameAs: [
          siteConfig.instagramUrl,
          siteConfig.facebookUrl,
          siteConfig.linkedinUrl,
        ],
        knowsAbout: [
          'Artificial Intelligence Automation',
          'Autonomous AI Agents',
          'Conversational Voice AI',
          'IVR Telephony Scheduling Systems',
          'Custom Web Application Development',
          'Next.js & TypeScript Engineering',
          'Cloud Infrastructure & DevOps',
          'AWS & Google Cloud Optimization',
          'Technical SEO',
          'Answer Engine Optimization (AEO)',
          'Generative Engine Optimization (GEO)',
          'Digital Marketing & Conversion Rate Optimization',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Anvaya Automation Engineering & Growth Services',
          itemListElement: servicesData.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.title,
              description: s.summary,
              url: `${SITE_URL}/services/${s.slug}`,
            },
          })),
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '5.0',
          reviewCount: String(clientReviews.length),
          bestRating: '5',
          worstRating: '1',
        },
        review: clientReviews.map((rev) => ({
          '@type': 'Review',
          reviewRating: {
            '@type': 'Rating',
            ratingValue: String(rev.rating),
            bestRating: '5',
          },
          author: {
            '@type': 'Person',
            name: rev.client,
            jobTitle: rev.role,
          },
          reviewBody: rev.quote,
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        description: siteConfig.description,
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-US',
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getFAQSchema(faqs: FAQItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getServiceDetailSchema(service: ServiceDetail) {
  const serviceUrl = `${SITE_URL}/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${serviceUrl}#service`,
        name: service.title,
        serviceType: service.title,
        category: service.category,
        description: service.description,
        url: serviceUrl,
        image: service.imageUrl,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: 'Worldwide',
        audience: {
          '@type': 'Audience',
          audienceType: service.idealFor,
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} Capabilities`,
          itemListElement: service.disciplines.map((d) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: d,
            },
          })),
        },
      },
      {
        '@type': 'HowTo',
        name: `How Anvaya Automation Delivers ${service.title}`,
        description: `Four-step delivery methodology for ${service.title}: ${service.process.map((p) => p.title).join(', ')}.`,
        step: service.process.map((p, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: p.title,
          text: p.desc,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      getBreadcrumbSchema([
        { name: 'Home', url: SITE_URL },
        { name: 'Services', url: `${SITE_URL}/services` },
        { name: service.title, url: serviceUrl },
      ]),
    ],
  };
}

export function getProjectDetailSchema(project: ProjectItem) {
  const projectUrl = `${SITE_URL}/projects/${project.slug}`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'TechArticle',
      '@id': `${projectUrl}#article`,
      headline: project.title,
      description: project.summary,
      image: project.imageUrl,
      datePublished: `${project.year}-01-01`,
      author: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      mainEntityOfPage: projectUrl,
      about: project.techStack.map((tech) => ({ '@type': 'Thing', name: tech })),
    },
    getBreadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      { name: 'Projects', url: `${SITE_URL}/projects` },
      { name: project.title.split(':')[0], url: projectUrl },
    ]),
  ];

  if (project.testimonial) {
    graph.push({
      '@type': 'Review',
      itemReviewed: { '@id': `${SITE_URL}/#organization` },
      reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' },
      author: {
        '@type': 'Person',
        name: project.testimonial.author,
        jobTitle: project.testimonial.role,
      },
      reviewBody: project.testimonial.quote,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getBlogPostSchema(post: BlogPost, url: string) {
  const isoDate = parseMonthYearToIso(post.date);
  const authorLinkedin = post.author.linkedin || siteConfig.founder.linkedinUrl;
  const wordCount =
    post.content.intro.split(/\s+/).length +
    post.content.conclusion.split(/\s+/).length +
    post.content.sections.reduce(
      (acc, sec) => acc + sec.paragraphs.join(' ').split(/\s+/).length,
      0
    );

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.title,
        description: post.summary,
        image: post.imageUrl,
        datePublished: isoDate,
        dateModified: isoDate,
        articleSection: post.category,
        wordCount,
        inLanguage: 'en-US',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
        author: {
          '@type': 'Person',
          name: post.author.name,
          jobTitle: post.author.designation,
          worksFor: { '@id': `${SITE_URL}/#organization` },
          sameAs: [authorLinkedin],
        },
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      getBreadcrumbSchema([
        { name: 'Home', url: SITE_URL },
        { name: 'Blog', url: `${SITE_URL}/blog` },
        { name: post.title, url },
      ]),
    ],
  };
}
