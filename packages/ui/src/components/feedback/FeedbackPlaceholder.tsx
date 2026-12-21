import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../lib/cx';
import { Heading } from '../Heading/Heading';
import { Text } from '../Text/Text';

export type FeedbackPlaceholderProps = HTMLAttributes<HTMLDivElement> & {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  illustration?: ReactNode;
  actions?: ReactNode;
  /**
   * Pose l'icône dans un cercle teinté `brand-subtle` de 48 px (design soft,
   * état vide). Laissé à `false` pour un état d'erreur, dont l'icône garde sa
   * propre couleur.
   */
  iconCircle?: boolean;
};

export function FeedbackPlaceholder({
  title,
  description,
  icon,
  illustration,
  actions,
  iconCircle = false,
  className,
  ...rest
}: FeedbackPlaceholderProps) {
  const titleId = useId();

  return (
    <div
      {...rest}
      aria-labelledby={titleId}
      className={cx('flex flex-col items-center gap-4 px-4 py-10 text-center', className)}
    >
      {illustration}
      {icon ? (
        <div
          className={cx(
            'inline-flex shrink-0 [&_svg]:block',
            iconCircle &&
              'size-12 items-center justify-center rounded-full bg-brand-subtle text-link',
          )}
          aria-hidden="true"
        >
          {icon}
        </div>
      ) : null}
      <Heading level={2} size="subtitle" id={titleId}>
        {title}
      </Heading>
      {description ? (
        <Text as="div" tone="muted" size="body-sm" className="max-w-md">
          {description}
        </Text>
      ) : null}
      {actions ? (
        <div className="flex flex-wrap items-center justify-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}
