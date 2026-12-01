import { getTranslations } from 'next-intl/server';
import { ArrowRight, Building2, Hammer, Sofa } from 'lucide-react';
import { Link, type AppLocale } from '@/i18n/routing';

export async function ServicesGrid({ locale }: { locale: AppLocale }) {
  const t = await getTranslations({ locale, namespace: 'home.services' });

  const services = [
    {
      id: 'stands',
      href: '/stands',
      icon: Hammer,
    },
    {
      id: 'scenography',
      href: '/escenografia',
      icon: Building2,
    },
    {
      id: 'furniture',
      href: '/mobiliario',
      icon: Sofa,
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
          {services.map(({ id, href, icon: Icon }) => (
            <article
              key={id}
              className="group flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-xl"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700 transition-colors group-hover:bg-yellow-500 group-hover:text-neutral-950">
                <Icon className="h-7 w-7" />
              </div>

              <h3 className="text-xl font-bold text-neutral-950">
                {t(`items.${id}.title`)}
              </h3>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600 sm:text-base">
                {t(`items.${id}.desc`)}
              </p>

              <Link
                href={href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 transition-colors group-hover:text-yellow-600"
              >
                {t('learnMore')}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
