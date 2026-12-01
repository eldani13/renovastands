import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import type { AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { PageHero } from '@/components/shared/page-hero';
import { CtaSection } from '@/components/shared/cta-section';
import {
  GalleryGrid,
  type GalleryCategory,
  type GalleryImageItem,
} from '@/components/sections/gallery/gallery-grid';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.gallery' });
  return buildPageMetadata({
    locale,
    path: '/galeria',
    title: t('title'),
    description: t('description'),
    ogImage: '/images/hero/gallery.webp',
  });
}

export default async function GaleriaPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'gallery' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const images = t.raw('images') as GalleryImageItem[];
  const filterLabels: Record<GalleryCategory, string> = {
    all: t('filters.all'),
    stands: t('filters.stands'),
    scenography: t('filters.scenography'),
    furniture: t('filters.furniture'),
    wraps: t('filters.wraps'),
  };

  const whatsappHref = buildWhatsAppUrl(tCommon('whatsapp_greeting'));

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('hero_subtitle')}
        imageSrc="/images/hero/gallery.webp"
        imageAlt={t('title')}
      />

      <GalleryGrid
        images={images}
        filterLabels={filterLabels}
        noResultsLabel={t('no_results')}
        lightboxLabels={{
          close: tCommon('close'),
          previous: tCommon('previous'),
          next: tCommon('next'),
          of: tCommon('of'),
        }}
      />

      {/* Stats */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
            {(['stat1', 'stat2', 'stat3'] as const).map((stat) => (
              <div
                key={stat}
                className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm"
              >
                <div className="text-4xl font-extrabold text-yellow-600">
                  {t(`stats.${stat}.value`)}
                </div>
                <div className="mt-2 text-sm font-medium text-neutral-600">
                  {t(`stats.${stat}.label`)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title={t('cta.title')}
        description={t('cta.subtitle')}
        primaryAction={{ label: t('cta.button1'), href: '/contacto' }}
        secondaryAction={{
          label: t('cta.button2'),
          href: whatsappHref,
          external: true,
        }}
        backgroundImage="/images/hero/gallery-cta.webp"
        backgroundAlt={t('cta.title')}
        objectPosition="object-[50%_15%]"
      />
    </div>
  );
}
