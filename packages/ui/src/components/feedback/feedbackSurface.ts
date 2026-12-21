import type { CSSProperties } from 'react';
import type { TextColor } from '../Text/Text';

export type FeedbackVariant = 'info' | 'success' | 'warning' | 'danger';

const TOKEN: Record<FeedbackVariant, string> = {
  info: '--d-ui-color-info',
  success: '--d-ui-color-success',
  warning: '--d-ui-color-warning',
  danger: '--d-ui-color-danger',
};

const ICON_CLASS: Record<FeedbackVariant, string> = {
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
};

export function feedbackVariantColor(variant: FeedbackVariant): TextColor {
  return variant;
}

export function feedbackIconClass(variant: FeedbackVariant): string {
  return ICON_CLASS[variant];
}

export function feedbackSurfaceStyle(variant: FeedbackVariant): CSSProperties {
  const token = TOKEN[variant];
  // Design soft : aplat teinté à 9 % sur le fond, sans contour — l'état se lit
  // à la couleur de l'aplat et à l'icône, plus à un filet coloré.
  return {
    backgroundColor: `color-mix(in srgb, var(${token}) 9%, var(--d-ui-color-bg))`,
  };
}

export function feedbackLiveRole(variant: FeedbackVariant): 'alert' | 'status' {
  return variant === 'danger' || variant === 'warning' ? 'alert' : 'status';
}

const ON_TOKEN: Record<FeedbackVariant, string> = {
  info: '--d-ui-color-on-info',
  success: '--d-ui-color-on-success',
  warning: '--d-ui-color-fg',
  danger: '--d-ui-color-on-danger',
};

/**
 * Notification : surface flottante du design soft — `surface-raised` (en
 * sombre, une surface plus claire porte le relief) et ombre douce `shadow-md`.
 */
export function feedbackNotificationShellStyle(): CSSProperties {
  return {
    backgroundColor: 'var(--d-ui-color-surface-raised)',
    boxShadow: 'var(--d-ui-shadow-md)',
  };
}

/** Bandeau icône carré 52×52, couleur pleine par variante. */
export function feedbackNotificationIconStyle(variant: FeedbackVariant): CSSProperties {
  return {
    backgroundColor: `var(${TOKEN[variant]})`,
    color: `var(${ON_TOKEN[variant]})`,
  };
}
