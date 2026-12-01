'use client';

import React, { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { z } from 'zod';
import { apiPostJson } from '@/lib/api-client';
import type { AppLocale } from '@/i18n/routing';
import { ReviewStars } from './review-stars';

export interface ReviewApi {
  id: string;
  name: string;
  rating: number;
  comment: string;
  locale?: string | null;
  createdAt: string;
}

interface ReviewFormProps {
  locale: AppLocale;
  onCreated: (review: ReviewApi, rating: number) => void;
  onCancel: () => void;
  onError: (msg: string) => void;
}

export function ReviewForm({
  locale,
  onCreated,
  onCancel,
  onError,
}: ReviewFormProps) {
  const t = useTranslations('reviews');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    comment: '',
    website: '', // honeypot
  });

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().trim().min(2, t('form.validation_name')).max(80),
        email: z.string().trim().email(t('form.validation_email')).max(120),
        rating: z.number().int().min(1).max(5),
        comment: z
          .string()
          .trim()
          .min(10, t('form.validation_comment'))
          .max(1000),
      }),
    [t]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (formData.website.trim() !== '') {
      onCancel();
      return;
    }

    const parsed = schema.safeParse({
      name: formData.name,
      email: formData.email,
      rating: formData.rating,
      comment: formData.comment,
    });

    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});

    try {
      setIsSubmitting(true);
      const created = await apiPostJson<ReviewApi>('/reviews', {
        ...parsed.data,
        locale,
      });
      setFormData({ name: '', email: '', rating: 5, comment: '', website: '' });
      onCreated(created, parsed.data.rating);
    } catch (err) {
      onError(err instanceof Error ? err.message : t('error.submit'));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto mb-14 max-w-2xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-md sm:p-8">
      <h3 className="mb-6 text-xl font-bold text-neutral-950">
        {t('form.title')}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <input
          type="text"
          name="website"
          value={formData.website}
          onChange={(e) =>
            setFormData({ ...formData, website: e.target.value })
          }
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-neutral-700">
              {t('form.name_label')}
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/30"
              placeholder={t('form.name_placeholder')}
              required
            />
            {fieldErrors.name && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.name}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-neutral-700">
              {t('form.email_label')}
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/30"
              placeholder={t('form.email_placeholder')}
              required
            />
            <p className="mt-1 text-xs text-neutral-500">
              {t('form.email_help')}
            </p>
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            {t('form.rating_label')}
          </label>
          <ReviewStars
            rating={formData.rating}
            interactive
            onChange={(rating) => setFormData({ ...formData, rating })}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-neutral-700">
            {t('form.comment_label')}
          </label>
          <textarea
            value={formData.comment}
            onChange={(e) =>
              setFormData({ ...formData, comment: e.target.value })
            }
            rows={4}
            className="w-full resize-none rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/30"
            placeholder={t('form.comment_placeholder')}
            required
          />
          {fieldErrors.comment && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.comment}</p>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 rounded-lg bg-neutral-950 py-3 text-sm font-semibold text-yellow-400 transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting
              ? t('form.submitting_button')
              : t('form.submit_button')}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
          >
            {t('form.cancel_button')}
          </button>
        </div>
      </form>
    </div>
  );
}
