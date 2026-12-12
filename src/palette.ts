import { useCallback, useEffect, useState } from 'react';

export type Palette = 'warm' | 'cool';
export const PALETTES: Palette[] = ['warm', 'cool'];
export const DEFAULT_PALETTE: Palette = 'cool';
export const PALETTE_KEY = 'xc-palette';

const isPalette = (v: unknown): v is Palette => v === 'warm' || v === 'cool';

/**
 * Palette resolution (the inline script in index.astro applies the same order before first paint):
 * ?palette=warm|cool  >  localStorage "xc-palette"  >  cool (default). The old "pastel" value falls back to warm.
 */
export function readPalette(): Palette {
  // v3j: locked to cool (see index.astro); saved or requested warm values are ignored.
  return DEFAULT_PALETTE;
}

export function applyPalette(p: Palette) {
  document.documentElement.setAttribute('data-palette', p);
  try {
    localStorage.setItem(PALETTE_KEY, p);
  } catch {}
  // Keep ?palette= in sync when it is present, so a reload or shared link shows the chosen palette.
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('palette')) {
      url.searchParams.set('palette', p);
      window.history.replaceState(window.history.state, '', url);
    }
  } catch {}
  window.dispatchEvent(new CustomEvent('xc-palette', { detail: p }));
}

export function usePalette(): [Palette, (p: Palette) => void] {
  // Server render and first client render use the default so hydration matches; the effect syncs to the page.
  const [palette, setPalette] = useState<Palette>(DEFAULT_PALETTE);
  useEffect(() => {
    setPalette(readPalette());
    const onChange = (e: Event) => {
      const p = (e as CustomEvent).detail;
      if (isPalette(p)) setPalette(p);
    };
    window.addEventListener('xc-palette', onChange);
    return () => window.removeEventListener('xc-palette', onChange);
  }, []);
  const set = useCallback((p: Palette) => {
    applyPalette(p);
    setPalette(p);
  }, []);
  return [palette, set];
}
