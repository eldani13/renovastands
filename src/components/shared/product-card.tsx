import Image from 'next/image';
import { Check, MessageCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { buildProductQuoteWhatsAppUrl } from '@/lib/whatsapp';
import type { AppLocale } from '@/i18n/routing';

export interface ProductItem {
  title: string;
  description: string;
  image: string;
  specs?: string[];
}

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  specs?: string[] | string;
  specsLabel: string;
  buttonText: string;
  locale: AppLocale;
  className?: string;
}

export function ProductCard({
  title,
  description,
  image,
  specs,
  specsLabel,
  buttonText,
  locale,
  className,
}: ProductCardProps) {
  const safeSpecs = Array.isArray(specs) ? specs : specs ? [specs] : [];

  const whatsappHref = buildProductQuoteWhatsAppUrl({
    title,
    description,
    specs: safeSpecs,
    locale,
  });

  return (
    <Card
      className={cn(
        'group flex h-full flex-col overflow-hidden border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-100">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-neutral-950">{title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-neutral-600 line-clamp-2">
            {description}
          </p>
        </div>

        {safeSpecs.length > 0 && (
          <div className="mb-6 flex-1">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
              {specsLabel}
            </h4>
            <ul className="space-y-1.5 text-sm text-neutral-700">
              {safeSpecs.map((spec, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-yellow-600" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Button
          asChild
          variant="accent"
          className="mt-auto w-full bg-yellow-500 font-semibold text-neutral-950 hover:bg-yellow-400"
        >
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="mr-2 h-4 w-4" />
            {buttonText}
          </a>
        </Button>
      </div>
    </Card>
  );
}
