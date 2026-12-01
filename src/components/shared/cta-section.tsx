import Image from 'next/image';
import { Link } from '@/i18n/routing';

interface CtaAction {
  label: string;
  href: string;
  external?: boolean;
}

interface CtaSectionProps {
  title: string;
  description: string;
  primaryAction: CtaAction;
  secondaryAction?: CtaAction;
  backgroundImage?: string;
  backgroundAlt?: string;
  objectPosition?: string;
}

export function CtaSection({
  title,
  description,
  primaryAction,
  secondaryAction,
  backgroundImage,
  backgroundAlt = 'RENOVA',
  objectPosition = 'object-center',
}: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-neutral-950 py-20 text-white">
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt={backgroundAlt}
            fill
            sizes="100vw"
            className={`object-cover ${objectPosition}`}
          />
          <div className="absolute inset-0 bg-black/70" />
        </>
      )}

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-200">
          {description}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          {primaryAction.external ? (
            <a
              href={primaryAction.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-yellow-500 px-8 py-3.5 text-base font-semibold text-neutral-950 shadow-sm transition-colors hover:bg-yellow-400"
            >
              {primaryAction.label}
            </a>
          ) : (
            <Link
              href={primaryAction.href}
              className="inline-flex items-center justify-center rounded-lg bg-yellow-500 px-8 py-3.5 text-base font-semibold text-neutral-950 shadow-sm transition-colors hover:bg-yellow-400"
            >
              {primaryAction.label}
            </Link>
          )}

          {secondaryAction &&
            (secondaryAction.external ? (
              <a
                href={secondaryAction.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/85 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-neutral-950"
              >
                {secondaryAction.label}
              </a>
            ) : (
              <Link
                href={secondaryAction.href}
                className="inline-flex items-center justify-center rounded-lg border-2 border-white/85 px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-neutral-950"
              >
                {secondaryAction.label}
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
