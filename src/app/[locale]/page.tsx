import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link, type AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { AboutHighlights } from '@/components/sections/home/about-highlights';
import {
  ProjectsCarousel,
  type FeaturedProject,
} from '@/components/sections/home/projects-carousel';
import { ServicesGrid } from '@/components/sections/home/services-grid';
import { ReviewsSection } from '@/components/sections/reviews/reviews-section';
import { CtaSection } from '@/components/shared/cta-section';

const FEATURED_PROJECTS: FeaturedProject[] = [
  { id: 1, img: '/images/gallery/project-1.webp', alt: 'RENOVA Stand Project 1' },
  { id: 2, img: '/images/gallery/project-2.webp', alt: 'RENOVA Stand Project 2' },
  { id: 3, img: '/images/gallery/project-3.webp', alt: 'RENOVA Stand Project 3' },
  { id: 4, img: '/images/gallery/project-4.webp', alt: 'RENOVA Stand Project 4' },
  { id: 5, img: '/images/gallery/wrap-5.webp', alt: 'RENOVA Custom Wrap 1' },
  { id: 6, img: '/images/gallery/wrap-6.webp', alt: 'RENOVA Custom Wrap 2' },
  { id: 7, img: '/images/gallery/wrap-7.webp', alt: 'RENOVA Custom Wrap 3' },
  { id: 8, img: '/images/gallery/wrap-8.webp', alt: 'RENOVA Custom Wrap 4' },
  { id: 9, img: '/images/gallery/project-5.webp', alt: 'RENOVA Stand Project 5' },
  { id: 10, img: '/images/gallery/project-6.webp', alt: 'RENOVA Stand Project 6' },
  { id: 11, img: '/images/gallery/project-7.webp', alt: 'RENOVA Stand Project 7' },
  { id: 12, img: '/images/gallery/project-8.webp', alt: 'RENOVA Stand Project 8' },
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.home' });
  return buildPageMetadata({
    locale,
    path: '/',
    title: t('title'),
    description: t('description'),
    ogImage: '/images/hero/home.webp',
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [t, tCommon] = await Promise.all([
    getTranslations({ locale, namespace: 'home' }),
    getTranslations({ locale, namespace: 'common' }),
  ]);

  return (
    <div>
      {/* Responsive Hero */}
      <section className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden bg-neutral-950 text-white">
        <Image
          src="/images/hero/home.webp"
          alt="RENOVA Trade Show Booths & Event Solutions"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/45" />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/40 bg-yellow-500/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-yellow-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t('hero.badge')}</span>
            </div>

            <div className="mt-6">
              <Image
                src="/images/brand/wordmark.webp"
                alt="RENOVA"
                width={210}
                height={52}
                priority
                className="h-auto w-40 sm:w-52 object-contain"
              />
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {t('hero.title')}{' '}
              <span className="text-yellow-400">{t('hero.title_yellow')}</span>{' '}
              {t('hero.title_end')}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-neutral-200 sm:text-lg lg:text-xl">
              {t('hero.subtitle')}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-yellow-500 px-7 py-3.5 text-base font-semibold text-neutral-950 shadow-lg transition-colors hover:bg-yellow-400"
              >
                {t('hero.cta_quote')}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/galeria"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/80 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-neutral-950"
              >
                {t('hero.cta_portfolio')}
              </Link>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
              <div>
                <dt className="text-xs text-neutral-300 sm:text-sm">
                  {t('hero.stats.projects_label')}
                </dt>
                <dd className="mt-1 text-2xl font-extrabold text-yellow-400 sm:text-3xl">
                  {t('hero.stats.projects_value')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-neutral-300 sm:text-sm">
                  {t('hero.stats.years_label')}
                </dt>
                <dd className="mt-1 text-2xl font-extrabold text-yellow-400 sm:text-3xl">
                  {t('hero.stats.years_value')}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-neutral-300 sm:text-sm">
                  {t('hero.stats.clients_label')}
                </dt>
                <dd className="mt-1 text-2xl font-extrabold text-yellow-400 sm:text-3xl">
                  {t('hero.stats.clients_value')}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <AboutHighlights locale={locale} />

      <ProjectsCarousel
        eyebrow={t('proyectos.eyebrow')}
        title={t('proyectos.title')}
        subtitle={t('proyectos.subtitle')}
        viewAllLabel={t('proyectos.view_all')}
        prevLabel={tCommon('previous')}
        nextLabel={tCommon('next')}
        projects={FEATURED_PROJECTS}
      />

      <ServicesGrid locale={locale} />

      <ReviewsSection locale={locale} />

      <CtaSection
        title={t('cta.title')}
        description={t('cta.description')}
        primaryAction={{ label: t('cta.primary'), href: '/contacto' }}
        secondaryAction={{ label: t('cta.secondary'), href: '/galeria' }}
      />
    </div>
  );
}
