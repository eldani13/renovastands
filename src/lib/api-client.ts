import { getApiBaseUrl } from '@/config/env';

export class ApiError extends Error {
  status: number;
  details?: string[];

  constructor(message: string, status: number, details?: string[]) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

interface RequestOptions {
  params?: Record<string, string | number | undefined>;
  timeoutMs?: number;
  signal?: AbortSignal;
}

function buildUrl(
  path: string,
  params?: Record<string, string | number | undefined>
): string {
  const base = getApiBaseUrl();
  if (!base) {
    throw new ApiError(
      'API service URL is not configured (NEXT_PUBLIC_API_BASE_URL).',
      503
    );
  }
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${base}${cleanPath}`);
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

async function parseErrorResponse(res: Response): Promise<ApiError> {
  try {
    const body = await res.json();
    const details = Array.isArray(body?.errors)
      ? body.errors.map(String)
      : undefined;
    const message =
      typeof body?.message === 'string'
        ? body.message
        : details?.join(', ') || `Request failed (${res.status})`;
    return new ApiError(message, res.status, details);
  } catch {
    return new ApiError(`Request failed (${res.status})`, res.status);
  }
}

export async function apiGet<T>(
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { params, timeoutMs = 15000, signal } = options;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  signal?.addEventListener('abort', onExternalAbort, { once: true });

  try {
    const res = await fetch(buildUrl(path, params), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!res.ok) throw await parseErrorResponse(res);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onExternalAbort);
  }
}

export async function apiPostJson<T>(
  path: string,
  payload: unknown,
  options: RequestOptions = {}
): Promise<T> {
  const { timeoutMs = 15000, signal } = options;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const onExternalAbort = () => controller.abort();
  signal?.addEventListener('abort', onExternalAbort, { once: true });

  try {
    const res = await fetch(buildUrl(path), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!res.ok) throw await parseErrorResponse(res);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', onExternalAbort);
  }
}

export function apiPostFormData<T>(
  path: string,
  formData: FormData,
  onProgress?: (percent: number) => void,
  timeoutMs = 30000
): Promise<T> {
  const url = buildUrl(path);

  return new Promise<T>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', url, true);
    xhr.timeout = timeoutMs;
    xhr.setRequestHeader('Accept', 'application/json');

    xhr.upload.onprogress = (evt) => {
      if (evt.lengthComputable && onProgress) {
        onProgress(Math.round((evt.loaded * 100) / evt.total));
      }
    };

    xhr.onload = () => {
      let body: Record<string, unknown> | null = null;
      try {
        body = JSON.parse(xhr.responseText);
      } catch {
        body = null;
      }

      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(body as T);
      } else {
        const errors = Array.isArray(body?.errors)
          ? body.errors.map(String)
          : undefined;
        const message =
          typeof body?.message === 'string'
            ? body.message
            : errors?.join(', ') || `Request failed (${xhr.status})`;
        reject(new ApiError(message, xhr.status, errors));
      }
    };

    xhr.onerror = () => reject(new ApiError('Network error', 0));
    xhr.ontimeout = () => reject(new ApiError('Request timed out', 408));

    xhr.send(formData);
  });
}
