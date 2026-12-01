'use client';

import { Star } from 'lucide-react';

interface ReviewStarsProps {
  rating: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
}

export function ReviewStars({
  rating,
  interactive = false,
  onChange,
}: ReviewStarsProps) {
  return (
    <div className="flex gap-1" role={interactive ? 'radiogroup' : undefined}>
      {[1, 2, 3, 4, 5].map((star) =>
        interactive ? (
          <button
            key={star}
            type="button"
            onClick={() => onChange?.(star)}
            aria-label={`${star} / 5`}
            className="rounded p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500"
          >
            <Star
              className={`h-6 w-6 transition-colors ${
                star <= rating
                  ? 'fill-yellow-500 text-yellow-500'
                  : 'text-neutral-300 hover:text-yellow-400'
              }`}
            />
          </button>
        ) : (
          <Star
            key={star}
            className={`h-4 w-4 ${
              star <= rating
                ? 'fill-yellow-500 text-yellow-500'
                : 'text-neutral-300'
            }`}
          />
        )
      )}
    </div>
  );
}
