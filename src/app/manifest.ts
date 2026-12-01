import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Trade Show Booths & Event Solutions`,
    short_name: siteConfig.name,
    description:
      'Trade show booths, event scenography, custom wraps, and corporate furniture rental in Atlanta, Georgia and nationwide.',
    start_url: '/en',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#FFC107',
    icons: [
      {
        src: '/images/brand/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/images/brand/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
