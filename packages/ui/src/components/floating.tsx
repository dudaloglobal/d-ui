import { useLayoutEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import type { ThemeMode } from '../theme/ThemeProvider';

export type OverlayPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

export const OVERLAY_PADDING = 8;
export const OVERLAY_ARROW_WIDTH = 12;
export const OVERLAY_ARROW_HEIGHT = 6;

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  return reduced;
}

/**
 * Variables du tenant à reporter de l'hôte vers le portail : la couleur
 * principale, son survol, son encre et le focus, plus l'arrondi de contrôle
 * dont tous les rayons dérivent. Un portail est monté sur `document.body`, hors
 * du wrapper `ThemeProvider` qui porte ces surcharges en style inline ; sans ce
 * report, il repeint le thème de base et perd la marque et l'arrondi du tenant.
 */
const FORWARDED_TENANT_VARS = [
  '--d-ui-color-brand',
  '--d-ui-color-brand-hover',
  '--d-ui-color-on-brand',
  '--d-ui-color-focus',
  '--d-ui-radius-control',
] as const;

function themeHost(reference: Element | null): Element {
  return (
    reference?.closest('[data-d-ui-theme]') ??
    document.documentElement.closest('[data-d-ui-theme]') ??
    document.documentElement
  );
}

/** Theme on the closest ancestor, then the document — so a portal still paints tokens. */
export function useInheritedTheme(reference: Element | null): ThemeMode {
  return usePortalTheme(reference).theme;
}

/**
 * Thème ET surcharges `--d-ui-*` du tenant de l'hôte le plus proche, à poser sur
 * le portail : le portail récupère ainsi la marque, le focus et l'arrondi du
 * tenant, que ses jetons dérivés (`brand-subtle`, rayons…) recalculent sur place.
 */
export function usePortalTheme(reference: Element | null): {
  theme: ThemeMode;
  style: CSSProperties;
} {
  const [state, setState] = useState<{ theme: ThemeMode; style: CSSProperties }>({
    theme: 'light',
    style: {},
  });

  useLayoutEffect(() => {
    const host = themeHost(reference);
    const theme: ThemeMode =
      host.getAttribute('data-d-ui-theme') === 'dark' ? 'dark' : 'light';

    const style: Record<string, string> = {};
    if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
      const computed = window.getComputedStyle(host);
      for (const name of FORWARDED_TENANT_VARS) {
        const value = computed.getPropertyValue(name).trim();
        if (value) {
          style[name] = value;
        }
      }
    }

    setState((previous) =>
      previous.theme === theme &&
      FORWARDED_TENANT_VARS.every(
        (name) => previous.style[name as keyof CSSProperties] === style[name],
      )
        ? previous
        : { theme, style: style as CSSProperties },
    );
  }, [reference]);

  return state;
}

export function overlayPortalProps(theme: ThemeMode) {
  return {
    className: 'd-ui-overlay',
    'data-d-ui-theme': theme,
  } as const;
}
