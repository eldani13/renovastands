import { getTranslations } from 'next-intl/server';
import { ArrowRight, Eye, Gem, Lightbulb } from 'lucide-react';
import { Link, type AppLocale } from '@/i18n/routing';

export async function AboutHighlights({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'home.nosotros' });

  const pillars = [
    {
      key: 'mision',
      icon: Lightbulb,
    },
    {
      key: 'vision',
      icon: Eye,
    },
    {
      key: 'valores',
      icon: Gem,
    },
  ] as const;

  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-yellow-600">
            {t('eyebrow')}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-3 text-base text-neutral-600 sm:text-lg">
            {t('subtitle')}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {pillars.map(({ key, icon: Icon }) => (
            <div
              key={key}
              className="group rounded-2xl border border-neutral-200 bg-neutral-50/60 p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/70 hover:bg-white hover:shadow-lg"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-neutral-950 text-yellow-400 shadow-sm transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950">
                {t(`${key}.title`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t(`${key}.desc`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/nosotros"
            className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 transition-colors hover:text-yellow-600"
          >
            {t('cta')}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
