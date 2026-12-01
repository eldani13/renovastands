import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import type { AppLocale } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { PageHero } from '@/components/shared/page-hero';
import { PqrsForm } from '@/components/sections/pqrs/pqrs-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.pqrs' });
  return buildPageMetadata({
    locale,
    path: '/pqrs',
    title: t('title'),
    description: t('description'),
    ogImage: '/images/hero/contact.webp',
  });
}

export default async function PQRSPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'pqrs' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const infoItems = t.raw('form.info_items') as string[];
  const rights = t.raw('rights') as { title: string; description: string }[];
  const whatsappHref = buildWhatsAppUrl(tCommon('whatsapp_greeting'));

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        note={t('hero_note')}
        imageSrc="/images/hero/contact.webp"
        imageAlt={t('title')}
        objectPosition="object-[50%_30%]"
      />

      <PqrsForm infoItems={infoItems} />

      {/* Support Channels */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-extrabold text-neutral-950">
            {t('channels_title')}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card className="border-neutral-200 text-center shadow-sm">
              <CardHeader>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-950 text-yellow-400">
                  <Phone className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">
                  {t('channels.phone_title')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <a
                  href={`tel:${siteConfig.phones[0].raw}`}
                  className="block text-xl font-bold text-yellow-600 hover:underline"
                >
                  {siteConfig.phones[0].display}
                </a>
                <p className="text-sm text-neutral-600">
                  {t('channels.phone_note')}
                </p>
              </CardContent>
            </Card>

            <Card className="border-neutral-200 text-center shadow-sm">
              <CardHeader>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-950 text-yellow-400">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">
                  {t('channels.whatsapp_title')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xl font-bold text-yellow-600 hover:underline"
                >
                  {siteConfig.phones[0].display}
                </a>
                <p className="text-sm text-neutral-600">
                  {t('channels.whatsapp_note')}
                </p>
              </CardContent>
            </Card>

            <Card className="border-neutral-200 text-center shadow-sm">
              <CardHeader>
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-950 text-yellow-400">
                  <Mail className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">
                  {t('channels.email_title')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block text-lg font-bold text-yellow-600 hover:underline"
                >
                  {siteConfig.email}
                </a>
                <p className="text-sm text-neutral-600">
                  {t('channels.email_note')}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Client Rights */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-10 text-center text-3xl font-extrabold text-neutral-950">
            {t('rights_title')}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rights.map((right) => (
              <div
                key={right.title}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-neutral-950">
                  {right.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {right.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
