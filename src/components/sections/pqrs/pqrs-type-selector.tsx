'use client';

import {
  AlertTriangle,
  FileText,
  HelpCircle,
  Lightbulb,
} from 'lucide-react';

export type PqrsTypeKey = 'question' | 'complaint' | 'claim' | 'suggestion';

const TYPE_ICONS: Record<PqrsTypeKey, typeof HelpCircle> = {
  question: HelpCircle,
  complaint: AlertTriangle,
  claim: FileText,
  suggestion: Lightbulb,
};

interface PqrsTypeSelectorProps {
  title: string;
  subtitle: string;
  selected: PqrsTypeKey | '';
  types: Record<PqrsTypeKey, { label: string; description: string }>;
  onSelect: (type: PqrsTypeKey) => void;
}

const KEYS: PqrsTypeKey[] = ['question', 'complaint', 'claim', 'suggestion'];

export function PqrsTypeSelector({
  title,
  subtitle,
  selected,
  types,
  onSelect,
}: PqrsTypeSelectorProps) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-extrabold text-neutral-950">{title}</h2>
          <p className="mt-2 text-neutral-600">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {KEYS.map((key) => {
            const Icon = TYPE_ICONS[key];
            const active = selected === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelect(key)}
                aria-pressed={active}
                className={`flex flex-col items-center rounded-2xl border-2 p-6 text-center transition-all ${
                  active
                    ? 'border-yellow-500 bg-yellow-50/70 shadow-md'
                    : 'border-neutral-200 bg-white hover:border-neutral-400 hover:shadow-sm'
                }`}
              >
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${
                    active
                      ? 'bg-neutral-950 text-yellow-400'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-neutral-950">
                  {types[key].label}
                </h3>
                <p className="mt-2 text-sm text-neutral-600">
                  {types[key].description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
