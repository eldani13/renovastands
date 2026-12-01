'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductCard, type ProductItem } from '@/components/shared/product-card';
import type { AppLocale } from '@/i18n/routing';

export type StandCategoryKey = 'simple' | 'basic' | 'advanced' | 'custom';

interface StandsCatalogProps {
  locale: AppLocale;
  tabs: Record<StandCategoryKey, string>;
  products: Record<StandCategoryKey, ProductItem[]>;
  quoteButtonLabel: string;
  customQuoteButtonLabel: string;
  specsLabel: string;
}

const CATEGORIES: StandCategoryKey[] = ['simple', 'basic', 'advanced', 'custom'];

export function StandsCatalog({
  locale,
  tabs,
  products,
  quoteButtonLabel,
  customQuoteButtonLabel,
  specsLabel,
}: StandsCatalogProps) {
  return (
    <Tabs defaultValue="simple" className="w-full">
      <TabsList className="grid h-auto w-full grid-cols-2 gap-2 rounded-xl bg-neutral-100 p-1.5 md:grid-cols-4 mb-10">
        {CATEGORIES.map((category) => (
          <TabsTrigger
            key={category}
            value={category}
            className="rounded-lg py-2.5 text-sm font-semibold data-[state=active]:bg-neutral-950 data-[state=active]:text-yellow-400"
          >
            {tabs[category]}
          </TabsTrigger>
        ))}
      </TabsList>

      {CATEGORIES.map((category) => (
        <TabsContent key={category} value={category} className="mt-0">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products[category].map((stand, index) => (
              <ProductCard
                key={`${category}-${index}`}
                title={stand.title}
                description={stand.description}
                image={stand.image}
                specs={stand.specs}
                specsLabel={specsLabel}
                buttonText={
                  category === 'custom'
                    ? customQuoteButtonLabel
                    : quoteButtonLabel
                }
                locale={locale}
              />
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
