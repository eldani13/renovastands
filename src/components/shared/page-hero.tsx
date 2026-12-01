import Image from 'next/image';

interface PageHeroProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
  note?: string;
}

export function PageHero({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  objectPosition = 'object-center',
  note,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-neutral-950 py-24 text-white sm:py-28">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className={`object-cover ${objectPosition}`}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/80" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-4 h-1 w-14 rounded-full bg-yellow-500" />
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-neutral-200 sm:text-xl">
          {subtitle}
        </p>
        {note && (
          <p className="mx-auto mt-4 max-w-2xl text-sm text-yellow-300/95 sm:text-base">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
