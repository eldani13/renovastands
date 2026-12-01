'use client';

import React, { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Loader2 } from 'lucide-react';
import { z } from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { apiPostJson } from '@/lib/api-client';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import { PqrsTypeSelector, type PqrsTypeKey } from './pqrs-type-selector';
import { PqrsSuccess } from './pqrs-success';

const INITIAL_PQRS = {
  name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
  privacy: false,
  website: '',
};

export function PqrsForm({ infoItems }: { infoItems: string[] }) {
  const t = useTranslations('pqrs');
  const [selectedType, setSelectedType] = useState<PqrsTypeKey | ''>('');
  const [formData, setFormData] = useState(INITIAL_PQRS);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<{
    code: string;
    whatsappHref: string;
    usedFallback: boolean;
  } | null>(null);

  const schema = useMemo(
    () =>
      z.object({
        type: z.enum(['question', 'complaint', 'claim', 'suggestion'], {
          message: t('form.validation.type'),
        }),
        name: z.string().trim().min(2, t('form.validation.name')).max(100),
        email: z.string().trim().email(t('form.validation.email')).max(120),
        phone: z.string().trim().max(25).optional(),
        company: z.string().trim().max(100).optional(),
        subject: z.string().trim().min(4, t('form.validation.subject')).max(150),
        message: z.string().trim().min(10, t('form.validation.message')).max(2500),
        privacy: z.literal(true, { message: t('form.validation.privacy') }),
      }),
    [t]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || formData.website.trim() !== '') return;

    const parsed = schema.safeParse({ ...formData, type: selectedType || undefined });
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
    setIsSubmitting(true);

    const summaryText = [
      `PQRS - ${t(`type.${parsed.data.type}.label`)}`,
      `Name: ${parsed.data.name}`,
      `Email: ${parsed.data.email}`,
      parsed.data.phone ? `Phone: ${parsed.data.phone}` : '',
      parsed.data.company ? `Company: ${parsed.data.company}` : '',
      `Subject: ${parsed.data.subject}`,
      `Details: ${parsed.data.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappHref = buildWhatsAppUrl(summaryText);

    try {
      const res = await apiPostJson<{ id?: string }>('/pqrs', parsed.data);
      setSubmittedRef({
        code: res?.id || `PQRS-${Date.now().toString().slice(-6)}`,
        whatsappHref,
        usedFallback: false,
      });
    } catch {
      setSubmittedRef({
        code: `PQRS-${Date.now().toString().slice(-6)}`,
        whatsappHref,
        usedFallback: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setSelectedType('');
    setFormData(INITIAL_PQRS);
    setFieldErrors({});
  };

  const setField = (key: keyof typeof INITIAL_PQRS, value: string | boolean) =>
    setFormData((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <PqrsTypeSelector
        title={t('select_title')}
        subtitle={t('select_subtitle')}
        selected={selectedType}
        types={{
          question: { label: t('type.question.label'), description: t('type.question.description') },
          complaint: { label: t('type.complaint.label'), description: t('type.complaint.description') },
          claim: { label: t('type.claim.label'), description: t('type.claim.description') },
          suggestion: { label: t('type.suggestion.label'), description: t('type.suggestion.description') },
        }}
        onSelect={(type) => {
          setSelectedType(type);
          setSubmittedRef(null);
        }}
      />

      {selectedType && (
        <section className="border-y border-neutral-200 bg-neutral-50 py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Card className="border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl">{t(`type.${selectedType}.label`)}</CardTitle>
                <CardDescription>{t(`type.${selectedType}.description`)}</CardDescription>
              </CardHeader>
              <CardContent>
                {submittedRef ? (
                  <PqrsSuccess
                    code={submittedRef.code}
                    whatsappHref={submittedRef.whatsappHref}
                    usedFallback={submittedRef.usedFallback}
                    labels={{
                      title: t('form.success_title'),
                      desc: t('form.success_desc'),
                      fallback: t('form.error_fallback'),
                      whatsappCta: t('form.success_whatsapp_cta'),
                      sendAnother: t('form.send_another'),
                    }}
                    onReset={resetForm}
                  />
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <input
                      type="text"
                      name="website"
                      value={formData.website}
                      onChange={(e) => setField('website', e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <PqrsField label={`${t('form.name')} *`} error={fieldErrors.name}>
                        <Input value={formData.name} onChange={(e) => setField('name', e.target.value)} required />
                      </PqrsField>
                      <PqrsField label={`${t('form.email')} *`} error={fieldErrors.email}>
                        <Input type="email" value={formData.email} onChange={(e) => setField('email', e.target.value)} required />
                      </PqrsField>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <PqrsField label={t('form.phone')}>
                        <Input type="tel" value={formData.phone} onChange={(e) => setField('phone', e.target.value)} />
                      </PqrsField>
                      <PqrsField label={t('form.company')}>
                        <Input value={formData.company} onChange={(e) => setField('company', e.target.value)} />
                      </PqrsField>
                    </div>

                    <PqrsField label={`${t('form.subject')} *`} error={fieldErrors.subject}>
                      <Input
                        placeholder={t('form.subject_placeholder')}
                        value={formData.subject}
                        onChange={(e) => setField('subject', e.target.value)}
                        required
                      />
                    </PqrsField>

                    <PqrsField label={`${t('form.message')} *`} error={fieldErrors.message}>
                      <Textarea
                        placeholder={t('form.message_placeholder')}
                        value={formData.message}
                        onChange={(e) => setField('message', e.target.value)}
                        rows={5}
                        required
                      />
                    </PqrsField>

                    <div className="rounded-xl border border-yellow-200 bg-yellow-50/70 p-4">
                      <h4 className="mb-2 text-sm font-semibold text-neutral-900">{t('form.info_title')}</h4>
                      <ul className="space-y-1 text-xs text-neutral-700">
                        {infoItems.map((item, i) => (
                          <li key={i}>• {item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <label className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <input
                          type="checkbox"
                          checked={formData.privacy}
                          onChange={(e) => setField('privacy', e.target.checked)}
                          className="mt-1 h-4 w-4 rounded border-neutral-300 accent-yellow-500"
                        />
                        <span>{t('form.privacy')}</span>
                      </label>
                      {fieldErrors.privacy && (
                        <p className="mt-1 text-xs text-red-600">{fieldErrors.privacy}</p>
                      )}
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      variant="accent"
                      disabled={isSubmitting}
                      className="w-full bg-yellow-500 font-semibold text-neutral-950 hover:bg-yellow-400"
                    >
                      {isSubmitting ? (
                        <span className="inline-flex items-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {t('form.submitting')}
                        </span>
                      ) : (
                        t('form.submit')
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </section>
      )}
    </>
  );
}

function PqrsField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-neutral-700">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
