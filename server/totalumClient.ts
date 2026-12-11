import {
  sanitizeExternalHttpsUrl,
  type AgentTier,
  type CreditLimits,
  type ServerConfig,
} from './config.ts';

export interface TotalumApiErrorPayload {
  errorCode: string;
  errorMessage: string;
  errorDetails?: unknown;
}

export interface TotalumCallResult<T = Record<string, unknown>> {
  ok: boolean;
  status: number;
  data: T | null;
  error: TotalumApiErrorPayload | null;
  retryAfterSeconds: number | null;
}

function parseRetryAfter(headerValue: string | null): number | null {
  if (!headerValue) return null;
  const trimmed = headerValue.trim();
  const numeric = Number(trimmed);
  if (Number.isFinite(numeric) && numeric >= 0) {
    return Math.min(300, Math.max(1, Math.ceil(numeric)));
  }
  const parsedDate = Date.parse(trimmed);
  if (Number.isFinite(parsedDate)) {
    const diffSec = Math.ceil((parsedDate - Date.now()) / 1000);
    return Math.min(300, Math.max(1, diffSec));
  }
  return null;
}

export async function callTotalumApi<T = Record<string, unknown>>(
  config: ServerConfig,
  endpointPath: string,
  options: {
    method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
    body?: unknown;
    timeoutMs?: number;
  } = {}
): Promise<TotalumCallResult<T>> {
  if (!config.totalumApiKey) {
    return {
      ok: false,
      status: 503,
      data: null,
      error: {
        errorCode: 'TOTALUM_UNCONFIGURED',
        errorMessage:
          'TOTALUM_API_KEY is not configured on the server.',
      },
      retryAfterSeconds: null,
    };
  }

  const controller = new AbortController();
  const timeoutMs = options.timeoutMs ?? 25000;
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  const normalizedPath = endpointPath.startsWith('/')
    ? endpointPath
    : `/${endpointPath}`;
  const url = `${config.totalumBaseUrl}${normalizedPath}`;

  try {
    const response = await fetch(url, {
      method: options.method ?? 'GET',
      headers: {
        'api-key': config.totalumApiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body:
        options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });

    const retryAfterSeconds = parseRetryAfter(
      response.headers.get('retry-after')
    );

    const rawText = await response.text();
    let parsed: Record<string, unknown> | null = null;
    if (rawText) {
      try {
        parsed = JSON.parse(rawText) as Record<string, unknown>;
      } catch {
        parsed = null;
      }
    }

    if (parsed && parsed.errors && typeof parsed.errors === 'object') {
      const errObj = parsed.errors as Record<string, unknown>;
      return {
        ok: false,
        status: response.status || 502,
        data: null,
        error: {
          errorCode:
            typeof errObj.errorCode === 'string'
              ? errObj.errorCode
              : `HTTP_${response.status}`,
          errorMessage:
            typeof errObj.errorMessage === 'string'
              ? errObj.errorMessage
              : 'Totalum request failed.',
          errorDetails: errObj.errorDetails,
        },
        retryAfterSeconds,
      };
    }

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        data: null,
        error: {
          errorCode:
            response.status === 429
              ? 'RATE_LIMITED'
              : `TOTALUM_HTTP_${response.status}`,
          errorMessage:
            (parsed && typeof parsed.message === 'string'
              ? parsed.message
              : null) || `Totalum API returned HTTP ${response.status}.`,
        },
        retryAfterSeconds,
      };
    }

    const envelopeData =
      parsed && 'data' in parsed ? (parsed.data as T) : (parsed as T);

    return {
      ok: true,
      status: response.status,
      data: envelopeData ?? null,
      error: null,
      retryAfterSeconds,
    };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      status: isAbort ? 504 : 502,
      data: null,
      error: {
        errorCode: isAbort ? 'TOTALUM_TIMEOUT' : 'TOTALUM_NETWORK_ERROR',
        errorMessage: isAbort
          ? 'Totalum API request timed out.'
          : 'Unable to reach Totalum API.',
      },
      retryAfterSeconds: null,
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/** Body accepted by POST /projects/launch (see the Totalum API reference). */
export interface TotalumLaunchPayload {
  projectId: string;
  prompt: string;
  tier: AgentTier;
  engineVersion: 'v2';
  ownerEmail?: string;
  label?: string;
  description?: string;
  creditLimits: CreditLimits;
}

export async function probePreviewWorkerStatus(previewUrl: string): Promise<{
  status: 'ready' | 'updating' | 'unavailable';
  httpStatus: number | null;
}> {
  const safeUrl = sanitizeExternalHttpsUrl(previewUrl);
  if (!safeUrl) {
    return { status: 'unavailable', httpStatus: null };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch(safeUrl, {
      method: 'GET',
      redirect: 'manual',
      signal: controller.signal,
    });
    const previewHeader = response.headers.get('x-totalum-preview');
    if (response.status === 503 && previewHeader === 'updating') {
      return { status: 'updating', httpStatus: 503 };
    }
    if (response.status >= 200 && response.status < 400) {
      return { status: 'ready', httpStatus: response.status };
    }
    if (response.status === 503) {
      return { status: 'updating', httpStatus: 503 };
    }
    return { status: 'unavailable', httpStatus: response.status };
  } catch {
    return { status: 'updating', httpStatus: null };
  } finally {
    clearTimeout(timeoutId);
  }
}
