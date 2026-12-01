export interface FAQItem {
  question: string;
  answer: string;
}

export const homepageFaqs: FAQItem[] = [
  {
    question: 'What services does Anvaya Automation provide?',
    answer:
      'Anvaya Automation provides five core engineering and growth disciplines under one studio: AI Automation (autonomous AI agents, Voice AI receptionists, IVR scheduling, and workflow bridges), Custom Web Applications (Next.js SaaS platforms and portals), Cloud Infrastructure (AWS, GCP, Docker, Kubernetes, and DevOps automation), Technical SEO (SEO, AEO, and GEO), and Digital Marketing (performance acquisition and CRO funnels).',
  },
  {
    question: 'Where is Anvaya Automation located and which regions do you serve?',
    answer:
      'Anvaya Automation is headquartered in Ahmedabad, Gujarat, India, and partners with startups, healthcare providers, financial firms, and enterprise businesses across India, the United States, the United Kingdom, the United Arab Emirates, and worldwide.',
  },
  {
    question: 'What measurable business results do Anvaya Automation systems deliver?',
    answer:
      'Across deployed production engagements, our AI workflow and software systems eliminate 20+ hours of repetitive manual work per team every week, achieve 91% autonomous call resolution and 100% inbound answer rates with sub-600ms Voice AI, drive 84% automated customer renewals, and cut AWS or GCP cloud hosting bills by 30% to 50%.',
  },
  {
    question: 'How does Anvaya Automation prevent AI hallucinations in production workflows?',
    answer:
      'We constrain AI agents using Retrieval-Augmented Generation (RAG) grounded strictly on your verified enterprise databases, deterministic schema validation, strict API guardrails, and human-in-the-loop confirmation gates for high-stakes financial or client communications.',
  },
  {
    question: 'How quickly can Anvaya Automation build and deploy an AI workflow or web application?',
    answer:
      'Focused AI automation pipelines (such as CRM lead routing, invoice extraction, or IVR appointment scheduling) typically launch in 10 to 14 business days. Custom full-stack Next.js SaaS platforms and enterprise web applications are delivered in 6 to 10 weeks across transparent two-week sprints.',
  },
  {
    question: 'Do clients own 100% of the source code and keep their proprietary data private?',
    answer:
      'Yes. Clients receive 100% source code and intellectual property ownership from day one in clean TypeScript and Python repositories with zero vendor lock-in. We also enforce zero-data-retention AI API configurations and isolated VPC boundaries so your proprietary business data never trains public foundation models.',
  },
];

export const studioFactSheet = [
  { label: 'Company Name', value: 'Anvaya Automation (Anvaya Automations)' },
  { label: 'Headquarters', value: 'Ahmedabad, Gujarat, India' },
  { label: 'Service Coverage', value: 'India, USA, UK, UAE & Worldwide' },
  { label: 'Technical Leadership', value: 'Yash Prajapati — Co-Founder & Technical Lead' },
  { label: 'Core Engineering Stack', value: 'Next.js, TypeScript, Python, FastAPI, n8n, OpenAI, Anthropic, AWS, GCP' },
  { label: 'IP & Data Policy', value: '100% Client IP Ownership · Zero-Data-Retention AI Endpoints' },
  { label: 'Operating Hours', value: 'Monday – Saturday, 10:00 AM – 7:00 PM IST' },
  { label: 'Delivery Velocity', value: '10–14 Days (AI Workflows) · 6–10 Weeks (SaaS Platforms)' },
];
