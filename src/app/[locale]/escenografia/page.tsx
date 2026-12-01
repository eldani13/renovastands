import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Grid3x3, Layers, Monitor, Tv } from 'lucide-react';
import type { AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/shared/page-hero';
import {
  ProductCard,
  type ProductItem,
} from '@/components/shared/product-card';
import { CtaSection } from '@/components/shared/cta-section';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.scenography' });
  return buildPageMetadata({
    locale,
    path: '/escenografia',
    title: t('title'),
    description: t('description'),
    ogImage: '/images/hero/scenography.webp',
  });
}

export default async function EscenografiaPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'scenography' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const categories = [
    { key: 'stages', icon: Layers },
    { key: 'screens', icon: Monitor },
    { key: 'modulation', icon: Tv },
  ] as const;

  const features = [
    { key: 'feature1', icon: Layers },
    { key: 'feature2', icon: Monitor },
    { key: 'feature3', icon: Grid3x3 },
  ] as const;

  const processSteps = ['step1', 'step2', 'step3', 'step4'] as const;

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('hero_text')}
        imageSrc="/images/hero/scenography.webp"
        imageAlt={t('title')}
      />

      {/* Categories */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
          {categories.map(({ key, icon: Icon }) => {
            const products = t.raw(
              `category_details.${key}.products`
            ) as ProductItem[];

            return (
              <div key={key}>
                <div className="mb-12 text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-neutral-950 text-yellow-400 shadow-sm">
                    <Icon className="h-8 w-8" />
                  </div>
                  <h2 className="text-3xl font-extrabold text-neutral-950 sm:text-4xl">
                    {t(`categories.${key}`)}
                  </h2>
                  <p className="mx-auto mt-3 max-w-2xl text-base text-neutral-600 sm:text-lg">
                    {t(`category_details.${key}.description`)}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {products.map((product, index) => (
                    <ProductCard
                      key={`${key}-${index}`}
                      title={product.title}
                      description={product.description}
                      image={product.image}
                      specs={product.specs}
                      specsLabel={tCommon('specs_label')}
                      buttonText={t('button_text')}
                      locale={locale}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Advantages */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-14 text-center text-3xl font-extrabold text-neutral-950 sm:text-4xl">
            {t('features_section.title')}
          </h2>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map(({ key, icon: Icon }) => (
              <Card
                key={key}
                className="border-neutral-200 text-center shadow-sm"
              >
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                    <Icon className="h-7 w-7" />
                  </div>
                  <CardTitle className="text-xl">
                    {t(`features_section.${key}.title`)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {t(`features_section.${key}.description`)}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Process */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-14 text-center text-3xl font-extrabold text-neutral-950 sm:text-4xl">
            {t('process_section.title')}
          </h2>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <div key={step} className="text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-neutral-950 text-xl font-extrabold text-yellow-400">
                  {index + 1}
                </div>
                <h3 className="text-lg font-bold text-neutral-950">
                  {t(`process_section.${step}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                  {t(`process_section.${step}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        title={t('cta_section.title')}
        description={t('cta_section.description')}
        primaryAction={{ label: t('cta_section.button1'), href: '/contacto' }}
        secondaryAction={{ label: t('cta_section.button2'), href: '/galeria' }}
        backgroundImage="/images/hero/team.webp"
        backgroundAlt={t('cta_section.title')}
        objectPosition="object-[50%_30%]"
      />
    </div>
  );
}
