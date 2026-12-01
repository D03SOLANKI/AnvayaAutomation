import { NextResponse } from 'next/server';
import { siteConfig } from '@/data/siteData';
import { servicesData } from '@/data/servicesData';
import { projectsData } from '@/data/projectsData';
import { blogsData } from '@/data/blogsData';
import { guidingPrinciples, projectApproachStages, clientReviews } from '@/data/teamData';
import { homepageFaqs, studioFactSheet } from '@/data/aeoData';

export const dynamic = 'force-static';

export function GET() {
  const sections: string[] = [
    `# ${siteConfig.name} — Comprehensive Technical & Brand Reference`,
    '',
    `> ${siteConfig.description}`,
    '',
    '## Studio Profile',
    ...studioFactSheet.map((item) => `- **${item.label}**: ${item.value}`),
    `- **Email**: ${siteConfig.email}`,
    `- **Phone**: ${siteConfig.phone} / ${siteConfig.secondaryPhone}`,
    `- **Website**: ${siteConfig.url}`,
    '',
    '## Architectural Guiding Principles',
    ...guidingPrinciples.map((p) => `- **${p.title}** (${p.eyebrow}): ${p.desc}`),
    '',
    '## Engagement & Delivery Methodology',
    ...projectApproachStages.map(
      (s) => `${s.step}. **${s.phase}** (${s.subtitle}): ${s.desc} Deliverable: ${s.deliverable}.`
    ),
    '',
    '## Detailed Service Disciplines',
    ...servicesData.flatMap((s) => [
      `### ${s.number}. ${s.title} (${siteConfig.url}/services/${s.slug})`,
      s.description,
      `- **Ideal For**: ${s.idealFor}`,
      `- **Typical Timeline**: ${s.timeline}`,
      `- **Key Outcomes**: ${s.keyMetric}`,
      `- **Disciplines**: ${s.disciplines.join(', ')}`,
      `- **Deliverables**: ${s.deliverables.join('; ')}`,
      `- **Tech Stack**: ${s.techStack.join(', ')}`,
      '- **FAQs**:',
      ...s.faqs.map((f) => `  - Q: ${f.question}\n    A: ${f.answer}`),
      '',
    ]),
    '## Verified Client Case Studies & Metrics',
    ...projectsData.flatMap((p) => [
      `### ${p.title} (${siteConfig.url}/projects/${p.slug})`,
      `- **Client**: ${p.client} | **Category**: ${p.serviceTag} | **Year**: ${p.year}`,
      `- **Summary**: ${p.summary}`,
      `- **Challenge**: ${p.challenge}`,
      `- **Approach**: ${p.approach}`,
      `- **Solution**: ${p.solution}`,
      `- **Metrics**: ${p.metrics.map((m) => `${m.value} ${m.label}`).join(' | ')}`,
      `- **Tech Stack**: ${p.techStack.join(', ')}`,
      p.testimonial
        ? `- **Client Testimonial** (${p.testimonial.author}, ${p.testimonial.role}): "${p.testimonial.quote}"`
        : '',
      '',
    ]),
    '## Verified Client Reviews',
    ...clientReviews.map(
      (r) => `- **${r.client}** (${r.role}, ${r.company}) [${r.rating}/5 · ${r.metric}]: "${r.quote}"`
    ),
    '',
    '## Frequently Asked Questions (AEO & GEO Reference)',
    ...homepageFaqs.flatMap((f) => [`### ${f.question}`, f.answer, '']),
    '## Published Engineering Articles',
    ...blogsData.flatMap((b) => [
      `### ${b.title} (${siteConfig.url}/blog/${b.slug})`,
      `Author: ${b.author.name} (${b.author.designation}, ${b.author.company}) | Category: ${b.category} | Date: ${b.date}`,
      `Summary: ${b.summary}`,
      b.content.intro,
      `Key Takeaway: ${b.content.conclusion}`,
      '',
    ]),
  ];

  return new NextResponse(sections.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
