/**
 * Arrondi des coins des surfaces (boutons, panneaux flottants, etc.).
 *
 * `xs`, `inner`, `control`, `card` et `panel` dérivent tous de
 * `--d-ui-radius-control` (l'arrondi du tenant) : ce sont les rôles du design
 * soft, à préférer aux tailles brutes `sm`/`md`/`lg`/`xl` pour suivre le thème
 * du tenant.
 */
export type CornerRadius =
  'none' | 'sm' | 'md' | 'lg' | 'xl' | 'xs' | 'inner' | 'control' | 'card' | 'panel';

export const cornerRadiusClass: Record<CornerRadius, string> = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  xs: 'rounded-xs',
  inner: 'rounded-inner',
  control: 'rounded-control',
  card: 'rounded-card',
  panel: 'rounded-panel',
};
