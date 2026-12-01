'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { Lightbox } from '@/components/shared/lightbox';

export type GalleryCategory =
  | 'all'
  | 'stands'
  | 'scenography'
  | 'furniture'
  | 'wraps';

export interface GalleryImageItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
}

interface GalleryGridProps {
  images: GalleryImageItem[];
  filterLabels: Record<GalleryCategory, string>;
  noResultsLabel: string;
  lightboxLabels: {
    close: string;
    previous: string;
    next: string;
    of: string;
  };
}

const FILTER_ORDER: GalleryCategory[] = [
  'all',
  'stands',
  'scenography',
  'furniture',
  'wraps',
];

export function GalleryGrid({
  images,
  filterLabels,
  noResultsLabel,
  lightboxLabels,
}: GalleryGridProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const counts = useMemo(() => {
    const map: Record<GalleryCategory, number> = {
      all: images.length,
      stands: 0,
      scenography: 0,
      furniture: 0,
      wraps: 0,
    };
    for (const img of images) {
      map[img.category] += 1;
    }
    return map;
  }, [images]);

  const filteredImages = useMemo(
    () =>
      activeFilter === 'all'
        ? images
        : images.filter((img) => img.category === activeFilter),
    [images, activeFilter]
  );

  const openAt = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      {/* Sticky Filter Bar below Navbar */}
      <section className="sticky top-[68px] z-30 border-b border-neutral-200 bg-white/95 py-4 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {FILTER_ORDER.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    active
                      ? 'bg-neutral-950 text-yellow-400 shadow-sm'
                      : 'border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-400 hover:text-neutral-950'
                  }`}
                >
                  <span>{filterLabels[category]}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${
                      active
                        ? 'bg-yellow-500/20 text-yellow-300'
                        : 'bg-neutral-100 text-neutral-600'
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredImages.length === 0 ? (
            <div className="py-16 text-center text-neutral-500">
              {noResultsLabel}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredImages.map((image, index) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => openAt(index)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-100 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100">
                    <div className="p-5 text-white">
                      <p className="text-xs font-semibold uppercase tracking-wider text-yellow-400">
                        {filterLabels[image.category]}
                      </p>
                      <h3 className="mt-1 text-base font-bold">{image.title}</h3>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <Lightbox
        key={lightboxOpen ? `open-${lightboxIndex}` : 'closed'}
        images={filteredImages.map((img) => ({
          id: img.id,
          src: img.src,
          alt: img.alt,
          title: img.title,
          categoryLabel: filterLabels[img.category],
        }))}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        initialIndex={lightboxIndex}
        labels={lightboxLabels}
      />
    </>
  );
}
