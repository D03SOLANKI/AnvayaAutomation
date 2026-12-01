import { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteData';

export default function robots(): MetadataRoute.Robots {
  const aiAndSearchAgents = [
    'Googlebot',
    'Google-Extended',
    'Bingbot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'PerplexityBot',
    'Perplexity-User',
    'ClaudeBot',
    'Claude-Web',
    'anthropic-ai',
    'Applebot-Extended',
    'meta-externalagent',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/_next/data/'],
      },
      ...aiAndSearchAgents.map((agent) => ({
        userAgent: agent,
        allow: ['/', '/llms.txt', '/llms-full.txt'],
      })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
