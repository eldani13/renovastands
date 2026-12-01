'use client';

import React, { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import { AlertCircle, Loader2 } from 'lucide-react';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { apiPostFormData } from '@/lib/api-client';
import { UploadLogo } from './upload-logo';
import { ContactSuccess, type CreatedContact } from './contact-success';
import {
  createContactSchema,
  INITIAL_CONTACT_STATE,
  type ContactFormState,
} from './contact-schema';

interface ContactFormProps {
  eventTypes: string[];
  boothSizes: string[];
}

export function ContactForm({ eventTypes, boothSizes }: ContactFormProps) {
  const t = useTranslations('contact');
  const [formData, setFormData] = useState<ContactFormState>(INITIAL_CONTACT_STATE);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [success, setSuccess] = useState<CreatedContact | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const schema = useMemo(
    () =>
      createContactSchema({
        firstName: t('form_section.validation.firstName'),
        lastName: t('form_section.validation.lastName'),
        company: t('form_section.validation.company'),
        phone: t('form_section.validation.phone'),
        eventType: t('form_section.validation.eventType'),
        boothSize: t('form_section.validation.boothSize'),
      }),
    [t]
  );

  const handleField = (field: keyof ContactFormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || formData.website.trim() !== '') return;

    const parsed = schema.safeParse(formData);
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
    setErrorMsg(null);
    setSuccess(null);
    setIsSubmitting(true);
    setProgress(0);

    try {
      const payload = new FormData();
      payload.append('firstName', parsed.data.firstName);
      payload.append('lastName', parsed.data.lastName);
      payload.append('company', parsed.data.company);
      payload.append('eventType', parsed.data.eventType);
      payload.append('boothSize', parsed.data.boothSize);
      payload.append('phone', parsed.data.phone);
      if (formData.logo) payload.append('logo', formData.logo);
      if (parsed.data.message) payload.append('message', parsed.data.message);

      const created = await apiPostFormData<CreatedContact>('/contact', payload, setProgress);
      setSuccess(created);
      setFormData(INITIAL_CONTACT_STATE);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : t('error_message.default'));
    } finally {
      setIsSubmitting(false);
      setProgress(null);
    }
  };

  return (
    <Card className="border-neutral-200 shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">{t('form_section.title')}</CardTitle>
        <CardDescription>{t('form_section.description')}</CardDescription>
      </CardHeader>

      <CardContent>
        {success && (
          <ContactSuccess
            contact={success}
            labels={{
              title: t('success_message.title'),
              description: t('success_message.description'),
              contact: t('success_message.contact'),
              company: t('success_message.company'),
              event: t('success_message.event'),
              boothSize: t('success_message.boothSize'),
              phone: t('success_message.phone'),
              logo: t('success_message.logo'),
              sendAnother: t('success_message.send_another'),
            }}
            onReset={() => setSuccess(null)}
          />
        )}

        {errorMsg && (
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
            <div>
              <p className="font-semibold text-red-900">{t('error_message.title')}</p>
              <p className="text-red-700">{errorMsg}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <input
            type="text"
            name="website"
            value={formData.website}
            onChange={(e) => handleField('website', e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label={`${t('form_section.firstName')} *`} error={fieldErrors.firstName}>
              <Input
                value={formData.firstName}
                onChange={(e) => handleField('firstName', e.target.value)}
                disabled={isSubmitting}
                required
              />
            </Field>
            <Field label={`${t('form_section.lastName')} *`} error={fieldErrors.lastName}>
              <Input
                value={formData.lastName}
                onChange={(e) => handleField('lastName', e.target.value)}
                disabled={isSubmitting}
                required
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label={`${t('form_section.company')} *`} error={fieldErrors.company}>
              <Input
                value={formData.company}
                onChange={(e) => handleField('company', e.target.value)}
                disabled={isSubmitting}
                required
              />
            </Field>
            <Field label={`${t('form_section.phone')} *`} error={fieldErrors.phone}>
              <Input
                type="tel"
                inputMode="tel"
                placeholder={t('form_section.phone_placeholder')}
                value={formData.phone}
                onChange={(e) => handleField('phone', e.target.value)}
                disabled={isSubmitting}
                required
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label={`${t('form_section.eventType')} *`} error={fieldErrors.eventType}>
              <Select
                value={formData.eventType}
                onValueChange={(value) => handleField('eventType', value)}
              >
                <SelectTrigger disabled={isSubmitting}>
                  <SelectValue placeholder={t('form_section.eventType_placeholder')} />
                </SelectTrigger>
                <SelectContent>
                  {eventTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label={`${t('form_section.boothSize')} *`} error={fieldErrors.boothSize}>
              <Select
                value={formData.boothSize}
                onValueChange={(value) => handleField('boothSize', value)}
              >
                <SelectTrigger disabled={isSubmitting}>
                  <SelectValue placeholder={t('form_section.boothSize_placeholder')} />
                </SelectTrigger>
                <SelectContent>
                  {boothSizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <UploadLogo
            file={formData.logo}
            onChange={(file) => setFormData((prev) => ({ ...prev, logo: file }))}
            labels={{
              label: t('form_section.upload.label'),
              cta: t('form_section.upload.cta'),
              orDrag: t('form_section.upload.or_drag'),
              hint: t('form_section.upload.hint'),
              recommendation: t('form_section.upload.recommendation'),
              replaceHint: t('form_section.upload.replace_hint'),
              remove: t('form_section.upload.remove'),
              invalidFile: t('form_section.upload.invalid_file'),
            }}
          />

          <Field label={t('form_section.message')}>
            <Textarea
              placeholder={t('form_section.message_placeholder')}
              value={formData.message}
              onChange={(e) => handleField('message', e.target.value)}
              rows={4}
              disabled={isSubmitting}
            />
          </Field>

          {progress !== null && (
            <div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
                <div
                  className="h-full rounded-full bg-yellow-500 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-1.5 text-xs text-neutral-500">
                {t('form_section.submitting')} {progress}%
              </p>
            </div>
          )}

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
                {t('form_section.submitting')}
              </span>
            ) : (
              t('form_section.submit')
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function Field({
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
