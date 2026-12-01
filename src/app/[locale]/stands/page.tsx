import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  CheckCircle2,
  Hammer,
  Palette,
  Truck,
  Users,
} from 'lucide-react';
import type { AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/shared/page-hero';
import { CtaSection } from '@/components/shared/cta-section';
import {
  StandsCatalog,
  type StandCategoryKey,
} from '@/components/sections/stands/stands-catalog';
import type { ProductItem } from '@/components/shared/product-card';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.stands' });
  return buildPageMetadata({
    locale,
    path: '/stands',
    title: t('title'),
    description: t('description'),
    ogImage: '/images/hero/stands.webp',
  });
}

export default async function StandsPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'stands' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  const categories: StandCategoryKey[] = [
    'simple',
    'basic',
    'advanced',
    'custom',
  ];

  const products = categories.reduce(
    (acc, key) => {
      acc[key] = t.raw(`products.${key}`) as ProductItem[];
      return acc;
    },
    {} as Record<StandCategoryKey, ProductItem[]>
  );

  const tabs: Record<StandCategoryKey, string> = {
    simple: t('tabs.simple'),
    basic: t('tabs.basic'),
    advanced: t('tabs.advanced'),
    custom: t('tabs.custom'),
  };

  const workSteps = [
    { key: 'step1', icon: Users },
    { key: 'step2', icon: Palette },
    { key: 'step3', icon: Hammer },
    { key: 'step4', icon: Truck },
  ] as const;

  const features = ['feature1', 'feature2', 'feature3', 'feature4'] as const;
  const faqs = t.raw('faqs.items') as { question: string; answer: string }[];

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('text')}
        imageSrc="/images/hero/stands.webp"
        imageAlt={t('title')}
      />

      {/* Catalog */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StandsCatalog
            locale={locale}
            tabs={tabs}
            products={products}
            quoteButtonLabel={t('quote_button')}
            customQuoteButtonLabel={t('custom_quote_button')}
            specsLabel={tCommon('specs_label')}
          />
        </div>
      </section>

      {/* How We Work */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-14 text-center text-3xl font-extrabold text-neutral-950 sm:text-4xl">
            {t('how_we_work.title')}
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {workSteps.map(({ key, icon: Icon }, idx) => (
              <Card
                key={key}
                className="h-full border-neutral-200 text-center shadow-sm"
              >
                <CardHeader>
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-xl bg-neutral-950 text-yellow-400">
                    <Icon className="h-7 w-7" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-yellow-600">
                    0{idx + 1}
                  </span>
                  <CardTitle className="text-xl">
                    {t(`how_we_work.${key}.title`)}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-relaxed">
                    {t(`how_we_work.${key}.desc`)}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-8 text-3xl font-extrabold text-neutral-950 sm:text-4xl">
                {t('features.title')}
              </h2>
              <div className="space-y-6">
                {features.map((key) => (
                  <div key={key} className="flex items-start gap-4">
                    <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-yellow-600" />
                    <div>
                      <h3 className="text-lg font-bold text-neutral-950">
                        {t(`features.${key}.title`)}
                      </h3>
                      <p className="mt-1 text-sm text-neutral-600 sm:text-base">
                        {t(`features.${key}.desc`)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/stands/premium-2.webp"
                alt={t('features.title')}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-extrabold text-neutral-950 sm:text-4xl">
            {t('faqs.title')}
          </h2>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="rounded-xl border border-neutral-200 bg-white px-5 shadow-sm"
              >
                <AccordionTrigger className="py-4 text-left text-base font-semibold text-neutral-950 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <CtaSection
        title={t('cta.title')}
        description={t('cta.description')}
        primaryAction={{ label: t('cta.primary'), href: '/contacto' }}
        secondaryAction={{ label: t('cta.secondary'), href: '/galeria' }}
      />
    </div>
  );
}
