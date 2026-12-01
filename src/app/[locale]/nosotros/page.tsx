import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Heart, Target, Trophy, Users } from 'lucide-react';
import type { AppLocale } from '@/i18n/routing';
import { buildPageMetadata } from '@/lib/seo';
import { PageHero } from '@/components/shared/page-hero';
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
  const t = await getTranslations({ locale, namespace: 'meta.about' });
  return buildPageMetadata({
    locale,
    path: '/nosotros',
    title: t('title'),
    description: t('description'),
    ogImage: '/images/hero/team.webp',
  });
}

const VALUE_ICONS = [Trophy, Users, Target, Heart] as const;

export default async function NosotrosPage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: 'about' });

  const values = t.raw('values') as { title: string; description: string }[];
  const milestones = t.raw('milestones') as { year: string; event: string }[];
  const stats = t.raw('stats') as { value: string; label: string }[];

  return (
    <div>
      <PageHero
        title={t('title')}
        subtitle={t('subtitle')}
        imageSrc="/images/hero/team.webp"
        imageAlt={t('title')}
        objectPosition="object-[50%_30%]"
      />

      {/* Story + Mission & Vision */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <h2 className="text-3xl font-extrabold text-neutral-950 sm:text-4xl">
                RENOVA · Atlanta, GA
              </h2>
              <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
                {t('story')}
              </p>

              <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2">
                <Card className="border-neutral-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t('mission_title')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed text-neutral-600">
                      {t('mission_desc')}
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card className="border-neutral-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {t('vision_title')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed text-neutral-600">
                      {t('vision_desc')}
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/gallery/project-4.webp"
                alt={t('title')}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-extrabold text-neutral-950 sm:text-4xl">
              {t('values_title')}
            </h2>
            <p className="mt-3 text-lg text-neutral-600">
              {t('values_subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = VALUE_ICONS[index % VALUE_ICONS.length];
              return (
                <Card
                  key={value.title}
                  className="h-full border-neutral-200 text-center shadow-sm"
                >
                  <CardHeader>
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-neutral-950 text-yellow-400">
                      <Icon className="h-7 w-7" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm leading-relaxed">
                      {value.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-extrabold text-neutral-950 sm:text-4xl">
              {t('timeline_title')}
            </h2>
            <p className="mt-3 text-lg text-neutral-600">
              {t('timeline_subtitle')}
            </p>
          </div>

          <ol className="relative space-y-8 border-l-2 border-yellow-500 pl-8">
            {milestones.map((item) => (
              <li key={item.year} className="relative">
                <span className="absolute -left-[41px] top-1.5 flex h-4 w-4 rounded-full border-4 border-white bg-yellow-500 shadow" />
                <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm">
                  <span className="text-lg font-extrabold text-yellow-600">
                    {item.year}
                  </span>
                  <p className="mt-1 text-sm text-neutral-700 sm:text-base">
                    {item.event}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-neutral-200 bg-neutral-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <div className="text-3xl font-extrabold text-yellow-600 sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-medium text-neutral-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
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
