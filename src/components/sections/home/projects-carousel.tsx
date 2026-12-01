'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/routing';

export interface FeaturedProject {
  id: number;
  img: string;
  alt: string;
}

interface ProjectsCarouselProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  viewAllLabel: string;
  prevLabel: string;
  nextLabel: string;
  projects: FeaturedProject[];
}

export function ProjectsCarousel({
  eyebrow,
  title,
  subtitle,
  viewAllLabel,
  prevLabel,
  nextLabel,
  projects,
}: ProjectsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByDirection = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(el.clientWidth * 0.85, 300);
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <section className="bg-neutral-50 py-20 border-y border-neutral-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-yellow-600">
              {eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-neutral-600">{subtitle}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByDirection(-1)}
              aria-label={prevLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 shadow-sm transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-yellow-400"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection(1)}
              aria-label={nextLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-900 shadow-sm transition-colors hover:border-neutral-950 hover:bg-neutral-950 hover:text-yellow-400"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative aspect-[4/3] w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl bg-neutral-200 shadow-sm sm:w-[46%] lg:w-[31.5%]"
            >
              <Image
                src={project.img}
                alt={project.alt}
                fill
                sizes="(max-width: 640px) 85vw, (max-width: 1024px) 46vw, 32vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/galeria"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-900 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition-colors hover:bg-neutral-950 hover:text-yellow-400"
          >
            {viewAllLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
