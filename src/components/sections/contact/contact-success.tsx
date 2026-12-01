'use client';

import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getApiBaseUrl } from '@/config/env';

export interface CreatedContact {
  id: string;
  firstName: string;
  lastName: string;
  company: string;
  eventType: string;
  boothSize: string;
  phone: string;
  message?: string | null;
  logoUrl?: string | null;
  createdAt: string;
}

interface ContactSuccessProps {
  contact: CreatedContact;
  labels: {
    title: string;
    description: string;
    contact: string;
    company: string;
    event: string;
    boothSize: string;
    phone: string;
    logo: string;
    sendAnother: string;
  };
  onReset: () => void;
}

export function ContactSuccess({
  contact,
  labels,
  onReset,
}: ContactSuccessProps) {
  const apiBase = getApiBaseUrl();

  return (
    <div className="mb-8 rounded-2xl border border-green-200 bg-green-50 p-6">
      <div className="flex items-start gap-4">
        <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-green-600" />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-green-900">{labels.title}</h3>
          <p className="mt-1 text-sm text-green-800">
            {labels.description}{' '}
            <span className="font-mono font-semibold text-green-950">
              {contact.id}
            </span>
          </p>

          <dl className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-green-900 sm:grid-cols-2">
            <div>
              <dt className="inline font-semibold">{labels.contact}: </dt>
              <dd className="inline">
                {contact.firstName} {contact.lastName}
              </dd>
            </div>
            <div>
              <dt className="inline font-semibold">{labels.company}: </dt>
              <dd className="inline">{contact.company}</dd>
            </div>
            <div>
              <dt className="inline font-semibold">{labels.event}: </dt>
              <dd className="inline">{contact.eventType}</dd>
            </div>
            <div>
              <dt className="inline font-semibold">{labels.boothSize}: </dt>
              <dd className="inline">{contact.boothSize}</dd>
            </div>
            <div>
              <dt className="inline font-semibold">{labels.phone}: </dt>
              <dd className="inline">{contact.phone}</dd>
            </div>
            {contact.logoUrl && apiBase && (
              <div className="flex items-center gap-2">
                <span className="font-semibold">{labels.logo}:</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${apiBase}${contact.logoUrl}`}
                  alt="Uploaded logo"
                  className="h-10 w-10 rounded bg-white object-contain p-1 ring-1 ring-green-200"
                />
              </div>
            )}
          </dl>

          <div className="mt-5">
            <Button type="button" variant="outline" onClick={onReset}>
              {labels.sendAnother}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
