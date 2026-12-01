export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  emphasizedTitle: string;
  category: 'AI' | 'Engineering' | 'Growth';
  iconSymbol: string;
  imageUrl: string;
  summary: string;
  description: string;
  idealFor: string;
  timeline: string;
  keyMetric: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  disciplines: string[];
  deliverables: string[];
  techStack: string[];
  process: { step: string; title: string; desc: string }[];
  faqs: { question: string; answer: string }[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: 'ai-automation',
    number: '01',
    title: 'AI Automation',
    emphasizedTitle: 'Automation',
    category: 'AI',
    iconSymbol: '◎',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    summary: 'Autonomous workflows, agents and intelligent chatbots that quietly do the work.',
    description: 'We design and deploy autonomous agent swarms, intelligent document processing pipelines, and event-driven software bridges that eliminate repetitive human busywork without sacrificing precision.',
    idealFor: 'Operations teams, clinics, financial firms & high-volume lead pipelines',
    timeline: '10–14 business days (focused workflows)',
    keyMetric: '20+ hrs/week saved · 91%–100% call/workflow autonomy',
    seoTitle: 'AI Automation Services & Autonomous AI Agents',
    seoDescription: 'Custom AI automation services, deterministic AI agents, Voice AI receptionists, IVR scheduling, and n8n workflow engineering by Anvaya Automation in Ahmedabad & worldwide.',
    keywords: [
      'AI automation services',
      'autonomous AI agents',
      'business workflow automation',
      'AI voice receptionist',
      'IVR appointment automation',
      'n8n workflow automation India',
      'enterprise RAG chatbots',
      'intelligent document extraction',
    ],
    disciplines: ['Workflow automation', 'Autonomous AI agents', 'CRM and lead routing', 'Intelligent document extraction'],
    deliverables: [
      'Comprehensive process audit & friction mapping',
      'Deterministic agentic reasoning loops with vector memory',
      'Custom webhook bridges across your existing software stack',
      '24/7 uptime monitoring, error recovery & staff handover'
    ],
    techStack: ['n8n', 'OpenAI', 'Anthropic', 'Python', 'LangChain', 'PostgreSQL', 'Zapier'],
    process: [
      { step: '01', title: 'Audit', desc: 'We map every repetitive task across your business to identify high-ROI automation targets.' },
      { step: '02', title: 'Architect', desc: 'We design deterministic workflows with strict fallback boundaries to prevent hallucinations.' },
      { step: '03', title: 'Deploy', desc: 'We connect your software via secure webhooks and test live production edge cases.' },
      { step: '04', title: 'Optimize', desc: 'Real-time telemetry and weekly model adjustments ensure perpetual system accuracy.' }
    ],
    faqs: [
      {
        question: 'How do you guarantee your AI agents do not hallucinate?',
        answer: 'We constrain our agents with Retrieval-Augmented Generation (RAG) and deterministic schema validation. The models only reference your verified enterprise databases and require source document verification prior to executing actions.'
      },
      {
        question: 'Can you integrate with our legacy software or custom databases?',
        answer: 'Yes. We frequently connect modern AI pipelines to on-premise SQL databases, legacy ERPs, Salesforce, and custom REST/GraphQL APIs without disrupting existing workflows.'
      },
      {
        question: 'How quickly can an automation pipeline be deployed?',
        answer: 'Focused workflows (such as lead triage or invoice extraction) are typically in production within 10 to 14 business days.'
      },
      {
        question: 'Does Anvaya Automation build AI Voice Receptionists and IVR systems?',
        answer: 'Yes. We engineer sub-600ms Voice AI receptionists and multi-language IVR scheduling systems integrated with Twilio, Google Calendar, WhatsApp Business API, and enterprise CRMs.'
      }
    ]
  },
  {
    slug: 'web-applications',
    number: '02',
    title: 'Web Applications',
    emphasizedTitle: 'Applications',
    category: 'Engineering',
    iconSymbol: '▭',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    summary: 'SaaS platforms, executive dashboards and portals built for sub-second speed.',
    description: 'We engineer high-performance web software using Next.js, React, and TypeScript. Focused on sub-second interactions, calm aesthetic typography, and clean architectures that scale gracefully.',
    idealFor: 'SaaS founders, multi-location brands & B2B client portals',
    timeline: '6–10 weeks (2-week agile sprints)',
    keyMetric: 'Sub-second TTFB · 84% automated renewals · 3.2x faster check-in',
    seoTitle: 'Custom Web Application & Next.js SaaS Development',
    seoDescription: 'Custom Next.js, React, TypeScript web applications, SaaS platforms, executive dashboards, and high-speed customer portals built with full IP ownership.',
    keywords: [
      'custom web application development',
      'Next.js development agency',
      'SaaS platform engineering',
      'TypeScript React developers India',
      'enterprise dashboard development',
      'progressive web app development Ahmedabad',
    ],
    disciplines: ['SaaS platforms', 'Executive dashboards', 'Customer portals', 'E-commerce engines'],
    deliverables: [
      'Figma design system with quiet luxury minimalism',
      'Modern Next.js App Router codebase with full type safety',
      'Relational database architecture & optimized API endpoints',
      'End-to-end automated testing and CI/CD pipelines'
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Prisma'],
    process: [
      { step: '01', title: 'Scope', desc: 'Clear product specifications and database schemas agreed before a single line of code.' },
      { step: '02', title: 'Interface', desc: 'Wireframes and high-fidelity prototypes crafted for effortless user intuition.' },
      { step: '03', title: 'Engineering', desc: 'Weekly staging releases, clean modular code, and sub-second page performance.' },
      { step: '04', title: 'Launch', desc: 'Automated zero-downtime deployment on Vercel or cloud VPCs with monitoring.' }
    ],
    faqs: [
      {
        question: 'Do you design the interface or only build the code?',
        answer: 'We manage both disciplines in-house. Our product designers create the entire interface in Figma, ensuring unified aesthetics before our engineers write production code.'
      },
      {
        question: 'What is your typical project timeline?',
        answer: 'Most custom SaaS platforms and portals are delivered in 6 to 10 weeks across iterative two-week development sprints.'
      },
      {
        question: 'Do we receive 100% ownership of the source code and IP?',
        answer: 'Yes. Every client receives full source code ownership in clean Git repositories with zero vendor lock-in or recurring licensing fees.'
      }
    ]
  },
  {
    slug: 'cloud-infrastructure',
    number: '03',
    title: 'Cloud Infrastructure',
    emphasizedTitle: 'Cloud',
    category: 'Engineering',
    iconSymbol: '☁',
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    summary: 'DevOps automation, resilient cloud pipelines, and isolated VPC architecture.',
    description: 'We construct immutable infrastructure using AWS, Docker, and Terraform. Ensuring 99.99% uptime, zero-downtime rolling deployments, and ironclad enterprise data isolation.',
    idealFor: 'Scaling tech teams, healthcare & compliance-sensitive workloads',
    timeline: '2–4 weeks (infrastructure & migration)',
    keyMetric: '30%–50% cloud bill reduction · 99.99% uptime architecture',
    seoTitle: 'Cloud Infrastructure, DevOps Automation & AWS/GCP Architecture',
    seoDescription: 'Resilient AWS & Google Cloud architecture, Docker & Kubernetes orchestration, Terraform IaC, CI/CD automation, and 30–50% cloud cost optimization.',
    keywords: [
      'cloud infrastructure engineering',
      'DevOps automation agency',
      'AWS and GCP architecture India',
      'Docker Kubernetes consulting',
      'Terraform infrastructure as code',
      'cloud cost optimization services',
    ],
    disciplines: ['AWS & GCP architecture', 'Kubernetes & Docker', 'CI/CD pipeline automation', 'Cost optimization'],
    deliverables: [
      'Infrastructure as Code (IaC) via Terraform with version control',
      'Multi-region automated database backups and disaster recovery',
      'Automated GitHub Actions CI/CD pipelines with staging previews',
      'Security audit and cost reduction recommendations'
    ],
    techStack: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'PostgreSQL'],
    process: [
      { step: '01', title: 'Audit', desc: 'We analyze current infrastructure bottlenecks, security gaps, and billing waste.' },
      { step: '02', title: 'Blueprint', desc: 'Architecting isolated VPCs, autoscaling groups, and private database subnets.' },
      { step: '03', title: 'Migration', desc: 'Gradual, zero-downtime workload migration with fallback DNS cutovers.' },
      { step: '04', title: 'Observability', desc: 'Prometheus, Grafana, and automated alerts for proactive health management.' }
    ],
    faqs: [
      {
        question: 'Can you lower our existing AWS or cloud bills?',
        answer: 'Yes. Our cloud audits consistently eliminate 30% to 50% of wasted compute costs by right-sizing instances, implementing autoscaling, migrating to ARM Graviton instances, and eliminating idle NAT gateway or storage sprawl.'
      },
      {
        question: 'Do you migrate live production workloads without downtime?',
        answer: 'Yes. We execute staged blue-green and rolling deployments backed by replicated databases and health-checked DNS cutovers so active users experience zero interruption.'
      },
      {
        question: 'How do you secure private AI models and enterprise data in the cloud?',
        answer: 'We deploy workloads inside isolated Virtual Private Clouds (VPCs), configure strict IAM least-privilege boundaries, enforce TLS 1.3 and AES-256 encryption, and route AI traffic only through zero-data-retention enterprise endpoints.'
      }
    ]
  },
  {
    slug: 'seo',
    number: '04',
    title: 'SEO Services',
    emphasizedTitle: 'SEO',
    category: 'Growth',
    iconSymbol: '↗',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
    summary: 'Programmatic SEO, technical website speed, and compounding organic search rankings.',
    description: 'We combine rigorous technical site optimization with semantic topical authority, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) so search engines and AI platforms surface and recommend your brand.',
    idealFor: 'B2B service companies, SaaS brands & multi-service enterprises',
    timeline: '4–6 weeks technical lift · 3–6 months compounding authority',
    keyMetric: 'Core Web Vitals green · Google + AI Search citation readiness',
    seoTitle: 'Technical SEO, AEO & Generative Engine Optimization (GEO) Services',
    seoDescription: 'Engineering-led technical SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) for Google, ChatGPT, Gemini, and Perplexity rankings.',
    keywords: [
      'technical SEO services',
      'generative engine optimization GEO',
      'answer engine optimization AEO',
      'programmatic SEO agency India',
      'Core Web Vitals optimization',
      'JSON-LD schema markup implementation',
      'AI search optimization ChatGPT Perplexity',
    ],
    disciplines: ['Technical SEO audits', 'AEO & GEO visibility engineering', 'Programmatic page generation', 'Core Web Vitals tuning'],
    deliverables: [
      'Comprehensive technical audit covering indexing, crawl budget & canonicals',
      'Core Web Vitals optimization achieving green scores across LCP, INP, and CLS',
      'Semantic keyword clustering and answer-first topical hierarchy maps',
      'Comprehensive JSON-LD schema markup & llms.txt AI-discovery implementation'
    ],
    techStack: ['Next.js SSR', 'Schema.org', 'llms.txt', 'Google Search Console', 'Ahrefs', 'Screaming Frog', 'Vercel Analytics'],
    process: [
      { step: '01', title: 'Audit', desc: 'Full crawl of existing site to identify broken links, redirect chains, and indexing blocks.' },
      { step: '02', title: 'Speed', desc: 'Code-splitting and asset optimization to achieve sub-second Core Web Vitals.' },
      { step: '03', title: 'Structure', desc: 'Building semantic topical hubs, structured schema, and AEO/GEO answer blocks for search & AI engines.' },
      { step: '04', title: 'Tracking', desc: 'Monthly ranking telemetry, AI citation monitoring, and organic conversion attribution dashboards.' }
    ],
    faqs: [
      {
        question: 'How soon can we expect organic search ranking results?',
        answer: 'Technical fixes (such as resolving indexing blocks, canonical mismatches, schema gaps, and Core Web Vitals) often yield visible improvements within 4 to 6 weeks. Broad keyword authority typically compounds over 3 to 6 months of consistent publishing.'
      },
      {
        question: 'What is the difference between SEO, AEO, and GEO?',
        answer: 'Traditional SEO ranks web pages in Google blue links. Answer Engine Optimization (AEO) structures direct, factual answers and FAQPage schemas for Google Featured Snippets and voice assistants. Generative Engine Optimization (GEO) builds entity clarity, structured citations, and llms.txt documentation so AI platforms like ChatGPT, Gemini, and Perplexity recommend your company in synthesized answers.'
      },
      {
        question: 'Why does Next.js technical architecture help search rankings?',
        answer: 'Server-rendered HTML lets search crawlers and AI bots read complete content immediately on the first HTTP request without waiting for client-side JavaScript execution, resulting in superior crawl efficiency and lower Time to First Byte.'
      }
    ]
  },
  {
    slug: 'digital-marketing',
    number: '05',
    title: 'Digital Marketing',
    emphasizedTitle: 'Marketing',
    category: 'Growth',
    iconSymbol: '✦',
    imageUrl: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80',
    summary: 'Precision performance marketing, conversion funnels, and data analytics.',
    description: 'We build data-driven customer acquisition funnels that convert visitors into loyal clients. Combining precision paid acquisition with high-converting landing pages and automated retention sequences.',
    idealFor: 'Growth-stage brands seeking lower CAC & automated lead nurturing',
    timeline: '2–3 weeks funnel launch · continuous optimization',
    keyMetric: 'Full revenue attribution · High-intent landing funnel CRO',
    seoTitle: 'Digital Marketing, Conversion Funnels & Performance Growth Systems',
    seoDescription: 'Data-driven digital marketing, Google & Meta acquisition funnels, conversion rate optimization (CRO), email lifecycle automation, and attribution analytics.',
    keywords: [
      'digital marketing agency India',
      'performance marketing services',
      'conversion rate optimization CRO',
      'B2B lead generation funnels',
      'marketing automation CRM',
      'Google Ads and Meta Ads management Ahmedabad',
    ],
    disciplines: ['Performance advertising', 'Conversion rate optimization (CRO)', 'Email marketing automation', 'Lifecycle analytics'],
    deliverables: [
      'Multi-channel acquisition strategy across Google, Meta, and LinkedIn',
      'High-converting landing page designs with A/B testing infrastructure',
      'Automated email nurture sequences and churn-prevention workflows',
      'End-to-end attribution dashboards linking ad spend directly to revenue'
    ],
    techStack: ['Google Ads', 'Meta Ads Manager', 'PostHog', 'Klaviyo', 'Customer.io', 'Google Analytics 4'],
    process: [
      { step: '01', title: 'Audience', desc: 'Deep research into customer acquisition costs, buying triggers, and competitive gaps.' },
      { step: '02', title: 'Funnels', desc: 'Designing streamlined landing pages tailored to specific high-intent search queries.' },
      { step: '03', title: 'Testing', desc: 'Running multivariate ad creative and copy experiments to establish winning baselines.' },
      { step: '04', title: 'Scale', desc: 'Systematically increasing spend on profitable campaigns while suppressing CAC.' }
    ],
    faqs: [
      {
        question: 'Do you manage ad creative as well as technical analytics?',
        answer: 'Yes. We craft the copy, graphic design, and landing pages in addition to tracking pixels, server-side conversion APIs, and CRM attribution setups, providing a turnkey growth solution.'
      },
      {
        question: 'How do you connect marketing leads with sales automation?',
        answer: 'Every lead captured from ads or landing pages triggers an automated webhook that enriches contact details, logs records in your CRM, and sends instant WhatsApp or calendar booking invitations.'
      },
      {
        question: 'Which ad channels does Anvaya Automation manage?',
        answer: 'We manage high-intent search campaigns on Google Ads, targeted B2B campaigns on LinkedIn, and creative performance funnels across Meta (Instagram & Facebook).'
      }
    ]
  }
];
