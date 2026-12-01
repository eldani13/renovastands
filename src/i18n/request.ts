import { getRequestConfig } from 'next-intl/server';
import { routing, type AppLocale } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
  let localeRaw = (await requestLocale)?.toLowerCase();

  if (!localeRaw || !routing.locales.includes(localeRaw as AppLocale)) {
    localeRaw = routing.defaultLocale;
  }

  const locale = localeRaw as AppLocale;

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
