/** Public CSS custom property names. Source of truth: `styles/tokens.css`. */
export const tokenNames = {
  colorBg: '--d-ui-color-bg',
  colorCanvas: '--d-ui-color-canvas',
  colorFg: '--d-ui-color-fg',
  colorFgMuted: '--d-ui-color-fg-muted',
  colorFgDisabled: '--d-ui-color-fg-disabled',
  colorBrand: '--d-ui-color-brand',
  colorBrandHover: '--d-ui-color-brand-hover',
  colorOnBrand: '--d-ui-color-on-brand',
  colorSurfaceMuted: '--d-ui-color-surface-muted',
  colorSurfaceHover: '--d-ui-color-surface-hover',
  colorSurfaceHeader: '--d-ui-color-surface-header',
  colorSurfaceRaised: '--d-ui-color-surface-raised',
  colorBrandSubtle: '--d-ui-color-brand-subtle',
  colorField: '--d-ui-color-field',
  colorFieldHover: '--d-ui-color-field-hover',
  colorLine: '--d-ui-color-line',
  colorLineSubtle: '--d-ui-color-line-subtle',
  colorLineControl: '--d-ui-color-line-control',
  colorLineControlHover: '--d-ui-color-line-control-hover',
  colorBorder: '--d-ui-color-border',
  colorBorderSubtle: '--d-ui-color-border-subtle',
  colorFocus: '--d-ui-color-focus',
  colorLink: '--d-ui-color-link',
  colorLinkVisited: '--d-ui-color-link-visited',
  colorDanger: '--d-ui-color-danger',
  colorOnDanger: '--d-ui-color-on-danger',
  colorWarning: '--d-ui-color-warning',
  colorOnWarning: '--d-ui-color-on-warning',
  colorSuccess: '--d-ui-color-success',
  colorOnSuccess: '--d-ui-color-on-success',
  colorInfo: '--d-ui-color-info',
  colorOnInfo: '--d-ui-color-on-info',
  fontSans: '--d-ui-font-sans',
  fontMono: '--d-ui-font-mono',
  radiusControl: '--d-ui-radius-control',
  radiusXs: '--d-ui-radius-xs',
  radiusInner: '--d-ui-radius-inner',
  radiusCard: '--d-ui-radius-card',
  radiusPanel: '--d-ui-radius-panel',
  radiusMd: '--d-ui-radius-md',
  zOverlay: '--d-ui-z-overlay',
  space1: '--d-ui-space-1',
  space2: '--d-ui-space-2',
  space3: '--d-ui-space-3',
  space4: '--d-ui-space-4',
  overlay: '--d-ui-overlay',
  shadowXs: '--d-ui-shadow-xs',
  shadowSm: '--d-ui-shadow-sm',
  shadowMd: '--d-ui-shadow-md',
  shadowLg: '--d-ui-shadow-lg',
  shadowFocus: '--d-ui-shadow-focus',
} as const;

export type TokenName = (typeof tokenNames)[keyof typeof tokenNames];

export type BrandTokens = Partial<{
  brand: string;
  brandHover: string;
  onBrand: string;
  focus: string;
  /**
   * Arrondi du tenant. Surcharge `--d-ui-radius-control`, d'où dérivent tous
   * les autres rayons (xs, inner, card, panel). Ex. `'4px'` pour un tenant
   * plus anguleux, `'12px'` pour un tenant plus rond.
   */
  radiusControl: string;
}>;

const brandToCss: Record<keyof BrandTokens, TokenName> = {
  brand: tokenNames.colorBrand,
  brandHover: tokenNames.colorBrandHover,
  onBrand: tokenNames.colorOnBrand,
  focus: tokenNames.colorFocus,
  radiusControl: tokenNames.radiusControl,
};

export function brandTokensToStyle(
  tokens: BrandTokens | undefined,
): Record<string, string> | undefined {
  if (!tokens) {
    return undefined;
  }
  const style: Record<string, string> = {};
  for (const key of Object.keys(brandToCss) as Array<keyof BrandTokens>) {
    const value = tokens[key];
    if (value) {
      style[brandToCss[key]] = value;
    }
  }
  return Object.keys(style).length > 0 ? style : undefined;
}
