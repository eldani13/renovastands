'use client';

import { CheckCircle2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PqrsSuccessProps {
  code: string;
  whatsappHref: string;
  usedFallback: boolean;
  labels: {
    title: string;
    desc: string;
    fallback: string;
    whatsappCta: string;
    sendAnother: string;
  };
  onReset: () => void;
}

export function PqrsSuccess({
  code,
  whatsappHref,
  usedFallback,
  labels,
  onReset,
}: PqrsSuccessProps) {
  return (
    <div className="rounded-2xl border border-green-200 bg-green-50 p-6">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-green-600" />
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-green-900">{labels.title}</h3>
          <p className="text-sm text-green-800">
            {labels.desc}{' '}
            <span className="font-mono font-semibold">{code}</span>
          </p>
          {usedFallback && (
            <p className="text-sm text-amber-800">{labels.fallback}</p>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              asChild
              variant="accent"
              className="bg-yellow-500 font-semibold text-neutral-950 hover:bg-yellow-400"
            >
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" />
                {labels.whatsappCta}
              </a>
            </Button>
            <Button type="button" variant="outline" onClick={onReset}>
              {labels.sendAnother}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
