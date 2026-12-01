import { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteData';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — AI Automation, Web & Growth Studio`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#FAF8F5',
    theme_color: '#121212',
    categories: ['business', 'technology', 'productivity'],
    icons: [
      {
        src: '/logos/anvaya-emblem-gold-obsidian.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
    ],
  };
}
