import type { ReactNode, Ref } from 'react';
import { cx } from '../lib/cx';

export type TextControlSize = 'sm' | 'md' | 'lg';

export const inputHeightClass: Record<TextControlSize, string> = {
  sm: 'min-h-8',
  md: 'min-h-9',
  lg: 'min-h-12',
};

export function mergeDescribedBy(
  ...ids: Array<string | undefined | false>
): string | undefined {
  const value = ids.filter((id): id is string => Boolean(id)).join(' ');
  return value || undefined;
}

export function stringifyValue(
  value: string | number | readonly string[] | undefined,
): string {
  if (value == null) return '';
  if (typeof value === 'number') return String(value);
  if (typeof value === 'string') return value;
  return value.join(',');
}

export function defaultCountMessage(count: number, maxLength?: number): string {
  if (maxLength == null) return String(count);
  const remaining = Math.max(0, maxLength - count);
  return remaining === 1 ? '1 caractère restant' : `${remaining} caractères restants`;
}

export function frameClass({
  size,
  invalid,
  valid,
  disabled,
  multiline,
  focusShadow,
}: {
  size: TextControlSize;
  invalid: boolean;
  valid?: boolean;
  disabled: boolean;
  multiline?: boolean;
  focusShadow?: boolean;
}): string {
  return cx(
    'flex w-full min-w-0 gap-2 rounded-control px-3 text-sm leading-5',
    'ring-1 ring-inset',
    multiline ? 'items-start py-2' : cx('items-center', inputHeightClass[size]),
    // Champ blanc, contour `line-control` conservé à 3:1 ; en erreur, un halo
    // teinté remplace l'ombre d'élévation ; désactivé, l'aplat `surface-muted`.
    disabled
      ? 'pointer-events-none bg-surface-muted text-fg-disabled ring-line'
      : invalid
        ? 'bg-bg text-fg ring-2 ring-danger shadow-[0_0_0_3px_color-mix(in_srgb,var(--d-ui-color-danger)_18%,transparent)]'
        : valid
          ? 'bg-bg text-fg shadow-xs ring-2 ring-success'
          : cx(
              'bg-bg text-fg shadow-xs ring-line-control hover:ring-line-control-hover',
              'focus-within:ring-2 focus-within:ring-focus',
              focusShadow && 'focus-within:shadow-[var(--d-ui-shadow-focus)]',
            ),
  );
}

export function TextFieldLayout({
  id,
  label,
  helper,
  error,
  required,
  invalid,
  valid,
  disabled,
  fullWidth,
  size,
  className,
  showCount,
  count,
  maxLength,
  countMessage,
  countId,
  helperId,
  multiline,
  focusShadow,
  frameRef,
  afterFrame,
  children,
}: {
  id?: string;
  label?: ReactNode;
  helper?: ReactNode;
  error?: ReactNode;
  required?: boolean;
  invalid: boolean;
  valid?: boolean;
  disabled: boolean;
  fullWidth: boolean;
  size: TextControlSize;
  className?: string;
  showCount?: boolean;
  count: number;
  maxLength?: number;
  countMessage: (count: number, maxLength?: number) => string;
  countId: string;
  helperId: string;
  multiline?: boolean;
  focusShadow?: boolean;
  frameRef?: Ref<HTMLDivElement>;
  afterFrame?: ReactNode;
  children: ReactNode;
}) {
  const description = invalid ? error : helper;
  const showHeader = Boolean(label) || showCount;

  return (
    <div
      className={cx(
        'flex flex-col',
        fullWidth ? 'w-full min-w-0' : 'w-80 max-w-full',
        className,
      )}
    >
      {showHeader ? (
        <div className="mb-2 flex items-center gap-4">
          {label ? (
            <label
              htmlFor={id}
              id={id ? `${id}-label` : undefined}
              className={cx(
                'min-w-0 flex-1 text-sm leading-5',
                disabled ? 'text-fg/40' : 'text-fg',
              )}
            >
              {label}
              {required ? <span aria-hidden="true"> *</span> : null}
            </label>
          ) : (
            <span className="flex-1" />
          )}
          {showCount ? (
            <span id={countId} className="shrink-0 text-sm leading-5 text-fg/70">
              {countMessage(count, maxLength)}
            </span>
          ) : null}
        </div>
      ) : null}
      <div
        ref={frameRef}
        className={frameClass({
          size,
          invalid,
          valid: Boolean(valid) && !invalid,
          disabled,
          multiline,
          focusShadow,
        })}
      >
        {children}
      </div>
      {afterFrame}
      {description ? (
        <p
          id={helperId}
          className={cx(
            'mt-2 text-sm leading-5',
            invalid && error ? 'text-danger' : 'text-fg/70',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function ChromeButton({
  label,
  pressed,
  disabled,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={cx(
        'inline-flex size-6 shrink-0 items-center justify-center rounded-md text-fg/70',
        'hover:bg-surface-muted hover:text-fg',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
        'disabled:pointer-events-none disabled:opacity-50',
      )}
    >
      {children}
    </button>
  );
}

export function ClearIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 4l8 8M12 4l-8 8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EyeIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="8" cy="8" r="1.75" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function EyeOffIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 2l12 12M6.1 6.2A2.2 2.2 0 009.8 9.9M4.2 4.5C2.6 5.6 1.5 8 1.5 8s2.5 4.5 6.5 4.5c1.2 0 2.3-.4 3.2-1M11.7 11.2C13.2 10.2 14.5 8 14.5 8s-2.5-4.5-6.5-4.5c-.5 0-1 .07-1.4.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="4.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10.5 10.5L14 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckIcon() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-success"
    >
      <path
        d="M3.5 8.5l3 3 6-7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function AlertIcon() {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-danger"
    >
      <path
        d="M8 2.5L14.5 14h-13L8 2.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M8 7v3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="12.25" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function StatusIcon({ invalid, valid }: { invalid: boolean; valid?: boolean }) {
  if (invalid) return <AlertIcon />;
  if (valid) return <CheckIcon />;
  return null;
}

export const nativeInputClass =
  'min-w-0 flex-1 resize-none border-0 bg-transparent p-0 text-sm leading-5 text-inherit outline-none placeholder:text-fg/60';
