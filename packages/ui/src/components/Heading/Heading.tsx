import type { ElementType, HTMLAttributes } from 'react';
import { cx } from '../../lib/cx';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type HeadingSize = 'display' | 'title' | 'subtitle' | 'body';

export type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  /** Niveau sémantique. Rend un vrai `h1`…`h6` : il porte la structure du document. */
  level: HeadingLevel;
  /**
   * Taille visuelle, indépendante du niveau.
   *
   * Un `h2` peut avoir l'allure d'un `display` sans casser la hiérarchie.
   * Par défaut, la taille suit le niveau.
   */
  size?: HeadingSize;
  /** Graisse `font-bold`. Désactivée par défaut. */
  bold?: boolean;
};

const sizeClass: Record<HeadingSize, string> = {
  // Design soft : titres plus grands mais moins marqués. Page 30 px (24 px à
  // 390 px), section 24, carte 18 — la hiérarchie tient à la taille, pas au gras.
  display: 'text-3xl max-[390px]:text-2xl tracking-[-0.015em]',
  title: 'text-2xl tracking-[-0.01em]',
  subtitle: 'text-lg',
  body: 'text-base',
};

const defaultSizeForLevel: Record<HeadingLevel, HeadingSize> = {
  1: 'display',
  2: 'title',
  3: 'subtitle',
  4: 'body',
  5: 'body',
  6: 'body',
};

/**
 * Titre du design system.
 *
 * Le niveau sémantique et la taille visuelle sont deux props distinctes :
 * coupler les deux pousse à sauter des niveaux pour obtenir la bonne taille,
 * ce qui casse la navigation par titres (WCAG 1.3.1).
 *
 * Graisse moyenne (500) par défaut : la hiérarchie tient à la taille et à la
 * couleur, pas au gras. `bold` reste disponible pour une emphase forte.
 */
export function Heading({ level, size, bold = false, className, ...rest }: HeadingProps) {
  const Component = `h${level}` as ElementType;
  const resolvedSize = size ?? defaultSizeForLevel[level];

  return (
    <Component
      className={cx(
        bold ? 'font-bold' : 'font-medium',
        'text-fg text-balance',
        sizeClass[resolvedSize],
        className,
      )}
      {...rest}
    />
  );
}
