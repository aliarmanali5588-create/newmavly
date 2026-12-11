/**
 * Durable home for a website prompt that has to survive an authentication
 * round trip.
 *
 * The prompt is written before leaving the landing page for `/login`, and is
 * read back by the authenticated Dashboard composer. `localStorage` is used
 * first because it is the only browser store shared by every tab of the same
 * origin (so a new tab still sees the prompt); `sessionStorage` is a fallback
 * for browsers that deny `localStorage`.
 *
 * The text is never placed in a URL. The stored record is bound to the
 * Supabase user id once it is claimed, so one account's pending prompt can
 * never appear in another account's composer. It is only removed when the
 * user submits successfully, clears the composer, or opens the dashboard as a
 * different account.
 */

const STORAGE_KEY = 'mavly.pending-prompt.v1';
const MAX_PROMPT_LENGTH = 40000;
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

interface StoredPendingPrompt {
  text: string;
  updatedAt: number;
  ownerId: string | null;
}

function readRaw(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const local = window.localStorage.getItem(STORAGE_KEY);
    if (local) return local;
  } catch {
    // Storage can be blocked; try the fallback below.
  }
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function writeRaw(serialized: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Fall through to sessionStorage.
  }
  try {
    window.sessionStorage.setItem(STORAGE_KEY, serialized);
  } catch {
    // Both stores unavailable: the prompt cannot be persisted.
  }
}

function readStored(): StoredPendingPrompt | null {
  const raw = readRaw();
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<StoredPendingPrompt> | null;
    if (!parsed || typeof parsed !== 'object') return null;

    const text = parsed.text;
    if (typeof text !== 'string' || !text.trim()) return null;
    if (text.length > MAX_PROMPT_LENGTH) return null;

    const updatedAt = parsed.updatedAt;
    if (
      typeof updatedAt !== 'number' ||
      !Number.isFinite(updatedAt) ||
      Date.now() - updatedAt > MAX_AGE_MS ||
      updatedAt > Date.now() + 60_000
    ) {
      return null;
    }

    const ownerId =
      typeof parsed.ownerId === 'string' && parsed.ownerId.trim()
        ? parsed.ownerId
        : null;

    return { text, updatedAt, ownerId };
  } catch {
    return null;
  }
}

export function savePendingPrompt(
  text: string,
  ownerId: string | null = null
): void {
  if (typeof window === 'undefined') return;
  if (!text.trim() || text.length > MAX_PROMPT_LENGTH) return;

  writeRaw(
    JSON.stringify({
      text,
      updatedAt: Date.now(),
      ownerId,
    } satisfies StoredPendingPrompt)
  );
}

/**
 * Returns the pending prompt for this user and binds it to them. A stored
 * prompt that belongs to a different account is discarded rather than shown.
 */
export function claimPendingPrompt(ownerId: string | null): string | null {
  const stored = readStored();
  if (!stored) return null;

  if (stored.ownerId && ownerId && stored.ownerId !== ownerId) {
    clearPendingPrompt();
    return null;
  }

  if (!stored.ownerId && ownerId) {
    writeRaw(
      JSON.stringify({
        text: stored.text,
        updatedAt: stored.updatedAt,
        ownerId,
      } satisfies StoredPendingPrompt)
    );
  }

  return stored.text;
}

export function clearPendingPrompt(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore.
  }
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore.
  }
}
