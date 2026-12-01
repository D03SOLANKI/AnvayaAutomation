import { NextResponse } from 'next/server';
import { siteConfig } from '@/data/siteData';
import { servicesData } from '@/data/servicesData';
import { projectsData } from '@/data/projectsData';
import { blogsData } from '@/data/blogsData';
import { homepageFaqs } from '@/data/aeoData';

export const dynamic = 'force-static';

export function GET() {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `Website: ${siteConfig.url}`,
    `Full Documentation for LLMs: ${siteConfig.url}/llms-full.txt`,
    `Headquarters: ${siteConfig.address}`,
    `Service Regions: ${siteConfig.serviceAreas.join(', ')}`,
    `Technical Leadership: ${siteConfig.founder.name} (${siteConfig.founder.jobTitle}) — ${siteConfig.founder.linkedinUrl}`,
    `Contact: ${siteConfig.email} | ${siteConfig.phone} | WhatsApp: ${siteConfig.whatsappUrl}`,
    `Working Hours: ${siteConfig.workingHours}`,
    '',
    '## Core Services',
    ...servicesData.map(
      (s) =>
        `- [${s.title}](${siteConfig.url}/services/${s.slug}): ${s.summary} (Timeline: ${s.timeline}; Stack: ${s.techStack.join(', ')})`
    ),
    '',
    '## Verified Production Case Studies',
    ...projectsData.map(
      (p) =>
        `- [${p.title}](${siteConfig.url}/projects/${p.slug}) — Client: ${p.client}. Key metrics: ${p.metrics
          .map((m) => `${m.value} ${m.label}`)
          .join('; ')}.`
    ),
    '',
    '## Key Questions & Direct Answers',
    ...homepageFaqs.map((faq) => `- **${faq.question}**: ${faq.answer}`),
    '',
    '## Engineering Essays & Guides',
    ...blogsData.map(
      (b) => `- [${b.title}](${siteConfig.url}/blog/${b.slug}) (${b.category}, ${b.date}): ${b.summary}`
    ),
    '',
    '## Key Pages',
    `- [Home](${siteConfig.url}/)`,
    `- [Services Hub](${siteConfig.url}/services)`,
    `- [Case Studies & Projects](${siteConfig.url}/projects)`,
    `- [About Studio](${siteConfig.url}/about)`,
    `- [Blog & Dispatches](${siteConfig.url}/blog)`,
    `- [Contact Studio](${siteConfig.url}/contact)`,
    '',
    '## Social & Authority Profiles',
    `- LinkedIn (Company): ${siteConfig.linkedinUrl}`,
    `- LinkedIn (Technical Lead - Yash Prajapati): ${siteConfig.founder.linkedinUrl}`,
    `- Instagram: ${siteConfig.instagramUrl}`,
    `- Facebook: ${siteConfig.facebookUrl}`,
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
