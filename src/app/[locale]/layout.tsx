import type { ReactNode } from 'react';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server';
import { routing, type AppLocale } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { mainNavItems } from '@/config/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { WhatsAppFab } from '@/components/layout/whatsapp-fab';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#FFC107',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale: AppLocale = routing.locales.includes(locale as AppLocale)
    ? (locale as AppLocale)
    : routing.defaultLocale;

  const tMeta = await getTranslations({
    locale: safeLocale,
    namespace: 'meta.home',
  });

  return {
    metadataBase: new URL(siteConfig.domain),
    title: {
      default: tMeta('title'),
      template: '%s',
    },
    description: tMeta('description'),
    icons: {
      icon: '/images/brand/favicon.png',
      apple: '/images/brand/icon-192.png',
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }

  const typedLocale = locale as AppLocale;
  setRequestLocale(typedLocale);

  const [messages, tNav, tCommon, tMeta] = await Promise.all([
    getMessages({ locale: typedLocale }),
    getTranslations({ locale: typedLocale, namespace: 'nav' }),
    getTranslations({ locale: typedLocale, namespace: 'common' }),
    getTranslations({ locale: typedLocale, namespace: 'meta.home' }),
  ]);

  const navLinks = mainNavItems.map((item) => ({
    href: item.href,
    label: tNav(item.key),
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: siteConfig.name,
    image: `${siteConfig.domain}${siteConfig.ogImage}`,
    telephone: siteConfig.phones[0].raw,
    email: siteConfig.email,
    url: `${siteConfig.domain}/${typedLocale}`,
    description: tMeta('description'),
    address: {
      '@type': 'PostalAddress',
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: 'US',
    },
    areaServed: ['Atlanta', 'Georgia', 'United States'],
    sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
  };

  return (
    <html lang={typedLocale} className={inter.variable}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-yellow-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-neutral-950"
        >
          {tCommon('skip_to_content')}
        </a>

        <NextIntlClientProvider locale={typedLocale} messages={messages}>
          <div className="flex min-h-screen flex-col">
            <Navbar
              locale={typedLocale}
              links={navLinks}
              ctaLabel={tNav('cta')}
              openMenuLabel={tNav('open_menu')}
              closeMenuLabel={tNav('close_menu')}
            />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer locale={typedLocale} />
            <WhatsAppFab
              message={tCommon('whatsapp_greeting')}
              tooltip={tCommon('whatsapp_tooltip')}
            />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
