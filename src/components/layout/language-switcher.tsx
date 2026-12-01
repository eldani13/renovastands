'use client';

import { usePathname, useRouter, routing, type AppLocale } from '@/i18n/routing';

function UsFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3.5 w-5 rounded-[2px] shrink-0"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#B22234" />
      <g fill="#FFFFFF">
        <rect y="2" width="24" height="1.5" />
        <rect y="5" width="24" height="1.5" />
        <rect y="8" width="24" height="1.5" />
        <rect y="11" width="24" height="1.5" />
        <rect y="14" width="24" height="1.5" />
      </g>
      <rect width="10" height="8.5" fill="#3C3B6E" />
    </svg>
  );
}

function EsFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="h-3.5 w-5 rounded-[2px] shrink-0"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#AA151B" />
      <rect y="4" width="24" height="8" fill="#F1BF00" />
    </svg>
  );
}

export function LanguageSwitcher({
  currentLocale,
  onSelect,
}: {
  currentLocale: AppLocale;
  onSelect?: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSwitch = (nextLocale: AppLocale) => {
    if (nextLocale === currentLocale) return;
    router.replace(pathname, { locale: nextLocale });
    onSelect?.();
  };

  return (
    <div
      className="inline-flex items-center rounded-lg border border-neutral-200 bg-neutral-100 p-0.5"
      role="group"
      aria-label="Language selector"
    >
      {routing.locales.map((locale) => {
        const active = currentLocale === locale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => handleSwitch(locale)}
            aria-pressed={active}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              active
                ? 'bg-neutral-900 text-yellow-400 shadow-sm'
                : 'text-neutral-700 hover:text-neutral-950'
            }`}
          >
            {locale === 'en' ? <UsFlag /> : <EsFlag />}
            <span>{locale.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
