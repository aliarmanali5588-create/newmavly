import { useEffect } from 'react';

export const DARK_MODE_FAVICON = '/light.ico';
export const LIGHT_MODE_FAVICON = '/dark.ico';
const COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)';

export function getAdaptiveFaviconHref(isSystemDark: boolean): string {
  return isSystemDark ? DARK_MODE_FAVICON : LIGHT_MODE_FAVICON;
}

function getOrCreateAdaptiveFaviconLink(): HTMLLinkElement | null {
  if (typeof document === 'undefined') return null;

  const existingIcons = Array.from(
    document.head.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]')
  );

  let authoritative =
    existingIcons.find((el) => el.hasAttribute('data-adaptive-favicon')) ?? null;

  // Remove any non-authoritative or duplicate icon declarations
  for (const iconEl of existingIcons) {
    if (iconEl !== authoritative) {
      iconEl.remove();
    }
  }

  if (!authoritative) {
    authoritative = document.createElement('link');
    authoritative.rel = 'icon';
    authoritative.type = 'image/x-icon';
    authoritative.setAttribute('data-adaptive-favicon', '');
    document.head.appendChild(authoritative);
  }

  return authoritative;
}

export function updateAdaptiveFavicon(isSystemDark?: boolean): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const darkMatches =
    typeof isSystemDark === 'boolean'
      ? isSystemDark
      : Boolean(window.matchMedia?.(COLOR_SCHEME_QUERY).matches);

  const favicon = getOrCreateAdaptiveFaviconLink();
  if (!favicon) return;

  const targetHref = getAdaptiveFaviconHref(darkMatches);

  if (favicon.getAttribute('href') !== targetHref) {
    favicon.setAttribute('href', targetHref);
  }
}

export function useAdaptiveFavicon(): void {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia(COLOR_SCHEME_QUERY);

    updateAdaptiveFavicon(mediaQuery.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      updateAdaptiveFavicon(event.matches);
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    }

    // Legacy Safari (<14) fallback
    const legacyMq = mediaQuery as MediaQueryList & {
      addListener?: (listener: (event: MediaQueryListEvent) => void) => void;
      removeListener?: (listener: (event: MediaQueryListEvent) => void) => void;
    };
    legacyMq.addListener?.(handleChange);
    return () => {
      legacyMq.removeListener?.(handleChange);
    };
  }, []);
}
