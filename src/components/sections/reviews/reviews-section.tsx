'use client';

import { useEffect, useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { MessageCircle, User } from 'lucide-react';
import { apiGet } from '@/lib/api-client';
import type { AppLocale } from '@/i18n/routing';
import { ReviewStars } from './review-stars';
import { ReviewForm, type ReviewApi } from './review-form';

type ReviewsListResponse = {
  items: ReviewApi[];
  total: number;
  page: number;
  limit: number;
};

type ReviewsSummaryResponse = {
  total: number;
  average: number;
};

interface ReviewView {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const PAGE_LIMIT = 6;

function formatReviewDate(isoDate: string, locale: AppLocale): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d);
}

export function ReviewsSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations('reviews');

  const [reviews, setReviews] = useState<ReviewView[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [avg, setAvg] = useState(0);
  const [count, setCount] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mapApiToView = (r: ReviewApi): ReviewView => ({
    id: r.id,
    name: r.name,
    rating: r.rating,
    comment: r.comment,
    date: formatReviewDate(r.createdAt, locale),
  });

  const canLoadMore = useMemo(
    () => reviews.length < Math.max(total, count),
    [reviews.length, total, count]
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadInitial() {
      try {
        setIsLoading(true);
        setErrorMsg(null);
        setPage(1);

        const [summary, list] = await Promise.all([
          apiGet<ReviewsSummaryResponse>('/reviews/summary', {
            signal: controller.signal,
          }),
          apiGet<ReviewsListResponse>('/reviews', {
            params: { page: 1, limit: PAGE_LIMIT, locale },
            signal: controller.signal,
          }),
        ]);

        if (controller.signal.aborted) return;
        setAvg(summary.average ?? 0);
        setCount(summary.total ?? 0);
        setTotal(list.total ?? 0);
        setReviews((list.items ?? []).map(mapApiToView));
      } catch (err) {
        if (controller.signal.aborted) return;
        setErrorMsg(err instanceof Error ? err.message : t('error.load'));
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadInitial();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  const loadMore = async () => {
    if (isLoadingMore || !canLoadMore) return;
    try {
      setIsLoadingMore(true);
      const nextPage = page + 1;
      const list = await apiGet<ReviewsListResponse>('/reviews', {
        params: { page: nextPage, limit: PAGE_LIMIT, locale },
      });
      setReviews((prev) => [...prev, ...(list.items ?? []).map(mapApiToView)]);
      setTotal(list.total ?? total);
      setPage(nextPage);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('error.load_more'));
    } finally {
      setIsLoadingMore(false);
    }
  };

  return (
    <section className="border-t border-neutral-200/70 bg-neutral-50 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-950 sm:text-4xl">
            {t('title')}
          </h2>
          <p className="mt-3 text-lg text-neutral-600">{t('subtitle')}</p>

          <div className="mt-6">
            {isLoading ? (
              <div className="inline-flex animate-pulse items-center gap-2 text-neutral-500">
                <MessageCircle className="h-5 w-5" />
                <span>{t('loading')}</span>
              </div>
            ) : errorMsg ? (
              <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900">
                <MessageCircle className="h-4 w-4 text-amber-600" />
                <span>{errorMsg}</span>
              </div>
            ) : count > 0 ? (
              <div className="inline-flex items-center gap-3 rounded-full border border-neutral-200 bg-white px-5 py-2 shadow-sm">
                <ReviewStars rating={Math.round(avg)} />
                <span className="text-lg font-bold text-neutral-950">
                  {avg.toFixed(1)}
                </span>
                <span className="text-sm text-neutral-600">
                  ({count} {t('summary_text')})
                </span>
              </div>
            ) : null}
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg bg-yellow-500 px-6 py-3 text-sm font-semibold text-neutral-950 shadow-sm transition-colors hover:bg-yellow-400"
            >
              <MessageCircle className="h-4 w-4" />
              {t('write_button')}
            </button>
          </div>
        </div>

        {showForm && (
          <ReviewForm
            locale={locale}
            onError={setErrorMsg}
            onCancel={() => setShowForm(false)}
            onCreated={(created, rating) => {
              setReviews((prev) => [mapApiToView(created), ...prev]);
              setTotal((prev) => prev + 1);
              setCount((prev) => {
                const nextCount = prev + 1;
                setAvg((prevAvg) => (prevAvg * prev + rating) / nextCount);
                return nextCount;
              });
              setErrorMsg(null);
              setShowForm(false);
            }}
          />
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 h-11 w-11 rounded-full bg-neutral-200" />
                <div className="mb-2 h-4 w-2/3 rounded bg-neutral-200" />
                <div className="mb-4 h-3 w-1/3 rounded bg-neutral-200" />
                <div className="mb-2 h-3 w-full rounded bg-neutral-200" />
                <div className="h-3 w-5/6 rounded bg-neutral-200" />
              </div>
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-yellow-700">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-semibold text-neutral-950">
                        {review.name}
                      </h3>
                      <div className="mt-1 flex items-center gap-2">
                        <ReviewStars rating={review.rating} />
                        {review.date && (
                          <span className="text-xs text-neutral-500">
                            {review.date}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-700">
                    {review.comment}
                  </p>
                </article>
              ))}
            </div>

            {canLoadMore && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={loadMore}
                  disabled={isLoadingMore}
                  className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 disabled:opacity-60"
                >
                  {isLoadingMore
                    ? t('loading_more_button')
                    : t('load_more_button')}
                </button>
                <p className="mt-2 text-xs text-neutral-500">
                  {reviews.length} / {Math.max(total, count)} {t('shown_text')}
                </p>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-neutral-300 bg-white py-12 text-center">
            <MessageCircle className="mx-auto mb-3 h-12 w-12 text-neutral-300" />
            <h3 className="text-lg font-semibold text-neutral-700">
              {t('no_reviews.title')}
            </h3>
            <p className="mt-1 text-sm text-neutral-500">
              {t('no_reviews.subtitle')}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
