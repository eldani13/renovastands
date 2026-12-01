import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { routing } from '@/i18n/routing';

const ROUTES = [
  { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
  { path: '/stands', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/escenografia', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/mobiliario', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/galeria', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/nosotros', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/contacto', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/pqrs', priority: 0.5, changeFrequency: 'yearly' as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    for (const locale of routing.locales) {
      entries.push({
        url: `${siteConfig.domain}/${locale}${route.path}`,
        lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: {
            'en-US': `${siteConfig.domain}/en${route.path}`,
            'es-ES': `${siteConfig.domain}/es${route.path}`,
          },
        },
      });
    }
  }

  return entries;
}
