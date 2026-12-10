/**
 * Shared helpers for the Supabase OAuth redirect flow.
 *
 * Every OAuth sign-in returns to `/auth/callback`. The destination after a
 * successful exchange is carried in a `next` query parameter that is always
 * validated as a same-origin path to avoid open redirects.
 */

export const DEFAULT_AUTH_DESTINATION = '/dashboard';
export const AUTH_CALLBACK_PATH = '/auth/callback';

function getOrigin(): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return 'http://localhost';
}

/**
 * Accepts only internal, same-origin paths. Anything else falls back to the
 * dashboard. Rejects protocol-relative URLs, backslashes, control characters
 * and redirects back into the auth pages (which would loop).
 */
export function sanitizeRedirectPath(
  raw: string | null | undefined,
  origin: string = getOrigin()
): string {
  if (!raw || typeof raw !== 'string') return DEFAULT_AUTH_DESTINATION;

  let candidate = raw.trim();
  if (!candidate) return DEFAULT_AUTH_DESTINATION;

  try {
    candidate = decodeURIComponent(candidate);
  } catch {
    return DEFAULT_AUTH_DESTINATION;
  }

  if (!candidate.startsWith('/')) return DEFAULT_AUTH_DESTINATION;
  if (candidate.startsWith('//')) return DEFAULT_AUTH_DESTINATION;
  if (candidate.includes('\\')) return DEFAULT_AUTH_DESTINATION;
  if (/[\u0000-\u001f\u007f]/.test(candidate)) return DEFAULT_AUTH_DESTINATION;

  try {
    const parsed = new URL(candidate, origin);
    if (parsed.origin !== origin) return DEFAULT_AUTH_DESTINATION;

    const path = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    if (
      path === '/login' ||
      path.startsWith('/login?') ||
      path === AUTH_CALLBACK_PATH ||
      path.startsWith(`${AUTH_CALLBACK_PATH}?`) ||
      path.startsWith(`${AUTH_CALLBACK_PATH}/`)
    ) {
      return DEFAULT_AUTH_DESTINATION;
    }
    return path;
  } catch {
    return DEFAULT_AUTH_DESTINATION;
  }
}

/**
 * Absolute callback URL registered in Supabase's redirect allow list.
 *
 * `origin` defaults to the current window origin, but production serves the app
 * from `www.mavly.xyz` while the apex 308-redirects there. If a sign-in is ever
 * started on the apex, the provider would return to a different host than the
 * one that holds the PKCE verifier, so an explicit canonical origin can be
 * passed in to keep the callback on one host.
 */
export function buildOAuthCallbackUrl(
  next: string | null | undefined,
  origin: string = getOrigin()
): string {
  const destination = sanitizeRedirectPath(next, origin);
  return `${origin}${AUTH_CALLBACK_PATH}?next=${encodeURIComponent(destination)}`;
}

/**
 * Canonical origin for OAuth callbacks.
 *
 * Set `VITE_AUTH_ORIGIN` (e.g. `https://www.mavly.xyz`) when the deployment is
 * served from a canonical host, so the callback host always matches the host
 * that started the flow and holds the PKCE code verifier. Falls back to the
 * current origin, which is correct for local development and previews.
 */
export function getAuthOrigin(): string {
  const configured = (
    import.meta.env.VITE_AUTH_ORIGIN as string | undefined
  )?.trim();
  if (configured) {
    try {
      return new URL(configured).origin;
    } catch {
      // Malformed value: fall through to the current origin.
    }
  }
  return getOrigin();
}

/** Reads `?next=` from the current login/callback URL. */
export function readNextFromLocation(): string {
  if (typeof window === 'undefined') return DEFAULT_AUTH_DESTINATION;
  const params = new URLSearchParams(window.location.search);
  return sanitizeRedirectPath(params.get('next'));
}

const NEXT_STORAGE_KEY = 'mavly:oauth-next';

/**
 * Remembers the post-login destination for the callback. Supabase normally
 * preserves the `next` query parameter, but this survives the provider round
 * trip even if it is dropped.
 */
export function rememberOAuthDestination(next: string | null | undefined): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(
      NEXT_STORAGE_KEY,
      sanitizeRedirectPath(next)
    );
  } catch {
    // Private browsing / disabled storage: the query parameter still works.
  }
}

/** Reads and clears the remembered destination. */
export function readRememberedOAuthDestination(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.sessionStorage.getItem(NEXT_STORAGE_KEY);
    if (!stored) return null;
    window.sessionStorage.removeItem(NEXT_STORAGE_KEY);
    return sanitizeRedirectPath(stored);
  } catch {
    return null;
  }
}

/** Raw `?next=` value from the callback URL, before validation. */
export function readRawNextParam(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('next');
}

const PROVIDER_CACHE_TTL_MS = 5 * 60 * 1000;
let providerCache: { at: number; enabled: Record<string, boolean> } | null =
  null;

/**
 * Reads which social providers the Supabase project has enabled.
 *
 * This lets the login page fail with a friendly message instead of sending the
 * browser to a raw JSON "provider is not enabled" page. Returns `null` when the
 * check cannot be made, in which case the normal OAuth flow proceeds.
 *
 * A `null` result is deliberately NOT treated as "provider disabled": a blocked
 * or failed settings request must never be reported to the user as a disabled
 * provider, because that is a false diagnosis of a working configuration.
 */
export async function getEnabledOAuthProviders(): Promise<
  Record<string, boolean> | null
> {
  if (typeof window === 'undefined') return null;
  if (
    providerCache &&
    Date.now() - providerCache.at < PROVIDER_CACHE_TTL_MS
  ) {
    return providerCache.enabled;
  }

  const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
  const key = (
    import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  )?.trim();
  if (!url || !key) return null;

  try {
    const response = await fetch(
      `${url.replace(/\/+$/, '')}/auth/v1/settings`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } }
    );
    if (!response.ok) return null;

    const payload = (await response.json()) as {
      external?: Record<string, unknown>;
    };
    const external = payload?.external;
    if (!external || typeof external !== 'object') return null;

    const enabled: Record<string, boolean> = {};
    for (const [provider, value] of Object.entries(external)) {
      enabled[provider] = Boolean(value);
    }

    providerCache = { at: Date.now(), enabled };
    return enabled;
  } catch {
    return null;
  }
}

/**
 * Turns provider/Supabase auth errors into user-facing copy without echoing
 * tokens or raw server payloads.
 */
export function describeOAuthError(
  code?: string | null,
  description?: string | null
): string {
  const normalizedCode = (code ?? '').trim().toLowerCase();
  const normalizedDescription = (description ?? '').trim().toLowerCase();
  const haystack = `${normalizedCode} ${normalizedDescription}`;

  if (
    normalizedCode === 'access_denied' ||
    haystack.includes('access_denied') ||
    haystack.includes('user denied') ||
    haystack.includes('cancelled') ||
    haystack.includes('canceled')
  ) {
    return 'Sign-in was cancelled. You can try again whenever you are ready.';
  }

  if (
    haystack.includes('provider is not enabled') ||
    haystack.includes('unsupported provider')
  ) {
    return 'This sign-in provider is not enabled for Mavly yet. Please try the other option or contact support.';
  }

  if (
    haystack.includes('invalid redirect') ||
    haystack.includes('redirect url') ||
    haystack.includes('redirect_to')
  ) {
    return 'Sign-in is temporarily unavailable because the return address is not allowed. Please contact support.';
  }

  if (
    haystack.includes('code verifier') ||
    haystack.includes('code challenge') ||
    haystack.includes('both auth code and code verifier') ||
    haystack.includes('invalid request') ||
    haystack.includes('expired') ||
    haystack.includes('reused')
  ) {
    return 'This sign-in link is no longer valid. Please return to the login page and try again.';
  }

  if (
    haystack.includes('failed to fetch') ||
    haystack.includes('network') ||
    haystack.includes('timeout')
  ) {
    return 'We could not reach the authentication service. Check your connection and try again.';
  }

  if (haystack.includes('email not confirmed')) {
    return 'Your email address is not confirmed yet. Please confirm it and try again.';
  }

  return 'We could not complete sign-in. Please return to the login page and try again.';
}
