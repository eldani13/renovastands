import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import { Link, type AppLocale } from '@/i18n/routing';
import { siteConfig } from '@/config/site';
import { footerCompanyItems, footerServiceItems } from '@/config/navigation';

export async function Footer({ locale }: { locale: AppLocale }) {
  const [tFooter, tNav] = await Promise.all([
    getTranslations({ locale, namespace: 'footer' }),
    getTranslations({ locale, namespace: 'nav' }),
  ]);

  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 text-neutral-300 border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/images/brand/logo-light.webp"
                alt="RENOVA Logo"
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
              <span className="text-xl font-extrabold tracking-tight text-white">
                RENOVA
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              {tFooter('about')}
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {tFooter('services_title')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerServiceItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 transition-colors hover:text-yellow-400"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {tFooter('company_title')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {footerCompanyItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-neutral-400 transition-colors hover:text-yellow-400"
                  >
                    {tNav(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {tFooter('contact_us')}
            </h3>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-yellow-500" />
                <span>
                  {siteConfig.address.full}
                  <br />
                  {siteConfig.address.metro}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-yellow-500" />
                <a
                  href={`tel:${siteConfig.phones[0].raw}`}
                  className="hover:text-yellow-400 transition-colors"
                >
                  {siteConfig.phones[0].display}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-yellow-500" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-yellow-400 transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-yellow-500" />
                <span>{siteConfig.hours[locale]}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-neutral-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            &copy; {year} {siteConfig.name}. {tFooter('rights')}
          </p>
          <p>
            {tFooter('created_by')}{' '}
            <a
              href={siteConfig.creator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-yellow-500 hover:underline"
            >
              {siteConfig.creator.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
