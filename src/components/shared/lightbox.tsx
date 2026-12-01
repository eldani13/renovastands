'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';

export interface LightboxImage {
  id: string;
  src: string;
  alt: string;
  title?: string;
  categoryLabel?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  isOpen: boolean;
  onClose: () => void;
  initialIndex: number;
  labels: {
    close: string;
    previous: string;
    next: string;
    of: string;
  };
}

export function Lightbox({
  images,
  isOpen,
  onClose,
  initialIndex,
  labels,
}: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') goToPrevious();
      if (event.key === 'ArrowRight') goToNext();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, goToPrevious, goToNext]);

  if (!isOpen || images.length === 0) return null;

  const safeIndex = Math.min(currentIndex, images.length - 1);
  const currentImage = images[safeIndex];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        hideClose
        className="max-w-6xl w-[95vw] h-[90vh] border-neutral-800 bg-neutral-950/95 p-0 text-white"
      >
        <DialogTitle className="sr-only">
          {currentImage.title || currentImage.alt}
        </DialogTitle>

        <div className="relative flex h-full w-full flex-col justify-between">
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <div className="text-sm text-neutral-300">
              {safeIndex + 1} {labels.of} {images.length}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main image area */}
          <div className="relative flex-1 w-full overflow-hidden">
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label={labels.previous}
                  className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white transition-colors hover:bg-yellow-500 hover:text-neutral-950"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label={labels.next}
                  className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/60 p-2.5 text-white transition-colors hover:bg-yellow-500 hover:text-neutral-950"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div className="relative h-full w-full p-6 sm:p-10">
              <Image
                src={currentImage.src}
                alt={currentImage.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Caption & thumbnails */}
          <div className="border-t border-white/10 bg-black/70 px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                {currentImage.title && (
                  <h3 className="text-lg font-bold text-white">
                    {currentImage.title}
                  </h3>
                )}
                {currentImage.categoryLabel && (
                  <p className="text-xs font-medium uppercase tracking-wider text-yellow-400">
                    {currentImage.categoryLabel}
                  </p>
                )}
              </div>

              {images.length > 1 && (
                <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto pb-1 sm:max-w-md">
                  {images.map((image, index) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => setCurrentIndex(index)}
                      aria-label={image.title || image.alt}
                      className={`relative h-12 w-12 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                        index === safeIndex
                          ? 'border-yellow-400 opacity-100'
                          : 'border-transparent opacity-50 hover:opacity-90'
                      }`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
