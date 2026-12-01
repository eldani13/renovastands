import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

interface PageMetadataInput {
  locale: string;
  path: string;
  title: string;
  description: string;
  ogImage?: string;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  ogImage = siteConfig.ogImage,
}: PageMetadataInput): Metadata {
  const normalizedPath = path === '/' ? '' : path;
  const canonicalUrl = `${siteConfig.domain}/${locale}${normalizedPath}`;
  const fullOgImage = ogImage.startsWith('http')
    ? ogImage
    : `${siteConfig.domain}${ogImage}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en-US': `${siteConfig.domain}/en${normalizedPath}`,
        'es-ES': `${siteConfig.domain}/es${normalizedPath}`,
        'x-default': `${siteConfig.domain}/en${normalizedPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: `${siteConfig.name} Stands Atlanta`,
      locale: locale === 'en' ? 'en_US' : 'es_ES',
      alternateLocale: locale === 'en' ? ['es_ES'] : ['en_US'],
      type: 'website',
      images: [
        {
          url: fullOgImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [fullOgImage],
      site: siteConfig.social.twitterHandle,
      creator: siteConfig.social.twitterHandle,
    },
  };
}
