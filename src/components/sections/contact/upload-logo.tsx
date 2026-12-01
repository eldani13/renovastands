'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDropzone, type FileRejection } from 'react-dropzone';
import { UploadCloud, X } from 'lucide-react';

export interface UploadLogoLabels {
  label: string;
  cta: string;
  orDrag: string;
  hint: string;
  recommendation: string;
  replaceHint: string;
  remove: string;
  invalidFile: string;
}

interface UploadLogoProps {
  file: File | null;
  onChange: (file: File | null) => void;
  labels: UploadLogoLabels;
  maxSizeMB?: number;
}

const SAFE_IMAGE_TYPES = {
  'image/png': ['.png'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/webp': ['.webp'],
};

export function UploadLogo({
  file,
  onChange,
  labels,
  maxSizeMB = 3,
}: UploadLogoProps) {
  const [rejectionMsg, setRejectionMsg] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[], rejections: FileRejection[]) => {
      if (acceptedFiles.length > 0) {
        setRejectionMsg(null);
        onChange(acceptedFiles[0]);
      } else if (rejections.length > 0) {
        setRejectionMsg(labels.invalidFile);
      }
    },
    [onChange, labels.invalidFile]
  );

  const maxSizeBytes = useMemo(() => maxSizeMB * 1024 * 1024, [maxSizeMB]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop,
      multiple: false,
      accept: SAFE_IMAGE_TYPES,
      maxSize: maxSizeBytes,
    });

  const previewUrl = useMemo(
    () => (file ? URL.createObjectURL(file) : null),
    [file]
  );

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-neutral-700">
        {labels.label}
      </label>

      <div
        {...getRootProps()}
        className={[
          'relative flex w-full cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-white p-6 transition',
          isDragActive
            ? 'border-yellow-500 bg-yellow-50'
            : 'border-neutral-300 hover:border-neutral-400',
          isDragReject || rejectionMsg ? 'border-red-500 bg-red-50/40' : '',
        ].join(' ')}
      >
        <input {...getInputProps()} aria-label={labels.label} />

        {!previewUrl ? (
          <div className="space-y-2 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-600">
              <UploadCloud className="h-6 w-6" />
            </div>
            <p className="text-sm text-neutral-700">
              <span className="font-semibold text-neutral-950">
                {labels.cta}
              </span>{' '}
              {labels.orDrag}
            </p>
            <p className="text-xs text-neutral-500">{labels.hint}</p>
          </div>
        ) : (
          <div className="w-full">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-white p-1.5 ring-1 ring-neutral-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewUrl}
                  alt={file?.name || 'Logo preview'}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-neutral-900">
                  {file?.name}
                </p>
                <p className="text-xs text-neutral-500">
                  {file ? `${(file.size / 1024).toFixed(0)} KB` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setRejectionMsg(null);
                  onChange(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100"
              >
                <X className="h-3.5 w-3.5" />
                {labels.remove}
              </button>
            </div>
            <p className="mt-3 text-xs text-neutral-500">
              {labels.replaceHint}
            </p>
          </div>
        )}
      </div>

      {rejectionMsg && (
        <p className="mt-1.5 text-xs text-red-600">{rejectionMsg}</p>
      )}
      <p className="mt-1.5 text-xs text-neutral-500">{labels.recommendation}</p>
    </div>
  );
}
