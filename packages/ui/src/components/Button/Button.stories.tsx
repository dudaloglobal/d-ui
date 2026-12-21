import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { buttonArgTypes } from '../../../.storybook/arg-types';
import {
  chevronIconSource,
  componentSource,
  plusIconSource,
} from '../../../.storybook/docs-source';
import {
  buttonCopy,
  docsLocale,
  type ButtonDocsCopy,
} from '../../../.storybook/docs-locale';
import { cx } from '../../lib/cx';
import { Button, type ButtonRadius, type ButtonSize, type ButtonVariant } from './Button';
import { IconButton } from './IconButton';

function PlusIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M8 3v10M3 8h10"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UseCaseRow({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-4">{children}</div>;
}

function FillRow({ children }: { children: ReactNode }) {
  return <div className="flex w-full items-center gap-4">{children}</div>;
}

function DropdownButton({
  copy,
  variant,
  size,
}: {
  copy: ButtonDocsCopy;
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  return (
    <Button
      variant={variant}
      size={size}
      icon={<ChevronIcon />}
      iconPosition="end"
      aria-haspopup="true"
      aria-expanded={false}
    >
      {copy.dropdown}
    </Button>
  );
}

function SplitButton({
  copy,
  variant,
  size,
}: {
  copy: ButtonDocsCopy;
  variant?: ButtonVariant;
  size?: ButtonSize;
}) {
  const outlined = variant === 'secondary';
  return (
    <div
      className={cx(
        'inline-flex overflow-hidden rounded-md',
        outlined && 'ring-1 ring-inset ring-line-control',
      )}
    >
      <Button
        variant={variant}
        size={size}
        className={cx('!rounded-none', outlined && '!border-0')}
      >
        {copy.split}
      </Button>
      <span
        className={cx(
          'w-px shrink-0 self-stretch',
          outlined ? 'bg-border' : 'bg-on-brand/30',
        )}
        aria-hidden="true"
      />
      <IconButton
        variant={variant}
        size={size}
        icon={<ChevronIcon />}
        aria-label={copy.moreActions}
        aria-haspopup="true"
        aria-expanded={false}
        className={cx('!rounded-none', outlined && '!border-0')}
      />
    </div>
  );
}

function EmphasisUseCases({
  copy,
  variant,
  size,
  includeSplit = true,
}: {
  copy: ButtonDocsCopy;
  variant?: ButtonVariant;
  size?: ButtonSize;
  includeSplit?: boolean;
}) {
  return (
    <UseCaseRow>
      <Button variant={variant} size={size}>
        {copy.default}
      </Button>
      <Button variant={variant} size={size} disabled>
        {copy.disabled}
      </Button>
      <Button variant={variant} size={size} loading>
        {copy.saving}
      </Button>
      <Button variant={variant} size={size} icon={<PlusIcon />}>
        {copy.withIcon}
      </Button>
      <DropdownButton copy={copy} variant={variant} size={size} />
      {includeSplit ? <SplitButton copy={copy} variant={variant} size={size} /> : null}
    </UseCaseRow>
  );
}

const meta = {
  title: 'Components/Button',
  component: Button,
  argTypes: buttonArgTypes,
  parameters: {
    controls: {
      include: [
        'children',
        'variant',
        'size',
        'disabled',
        'loading',
        'loadingIndicator',
        'iconPosition',
        'fullWidth',
        'href',
        'external',
        'externalLabel',
        'target',
        'rel',
        'isSelected',
        'radius',
      ],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  name: 'Par défaut',
  render: (args, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return <Button {...args}>{args.children ?? copy.continue}</Button>;
  },
};

export const HighEmphasis: Story = {
  name: 'Forte emphase',
  parameters: componentSource(
    "import { Button, IconButton } from '@dudaloglobal/d-ui';",
    `<Button>Par défaut</Button>
<Button disabled>Désactivé</Button>
<Button loading>Enregistrement</Button>
<Button icon={plus}>Avec icône</Button>
<Button icon={chevron} iconPosition="end" aria-haspopup="true">
  Menu
</Button>
<Button>Fractionné</Button>
<IconButton icon={chevron} aria-label="Plus d'actions" aria-haspopup="true" />
<IconButton icon={plus} aria-label="Ajouter" />`,
    `${plusIconSource}\n\n${chevronIconSource}`,
  ),
  render: (_, { globals }) => (
    <EmphasisUseCases copy={buttonCopy(docsLocale(globals.locale))} />
  ),
};

export const MediumEmphasis: Story = {
  name: 'Emphase moyenne',
  parameters: componentSource(
    "import { Button } from '@dudaloglobal/d-ui';",
    `<Button variant="secondary">Par défaut</Button>
<Button variant="secondary" disabled>
  Désactivé
</Button>
<Button variant="secondary" loading>
  Enregistrement
</Button>
<Button variant="secondary" icon={plus}>
  Avec icône
</Button>`,
    plusIconSource,
  ),
  render: (_, { globals }) => (
    <EmphasisUseCases copy={buttonCopy(docsLocale(globals.locale))} variant="secondary" />
  ),
};

export const Toggled: Story = {
  name: 'Bouton bascule',
  parameters: componentSource(
    "import { Button } from '@dudaloglobal/d-ui';",
    `<Button variant="secondary">S'abonner</Button>
<Button variant="secondary" isSelected>
  Abonné
</Button>`,
  ),
  render: (_, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return (
      <UseCaseRow>
        <Button variant="secondary">{copy.subscribe}</Button>
        <Button variant="secondary" isSelected>
          {copy.subscribed}
        </Button>
      </UseCaseRow>
    );
  },
};

export const LowEmphasis: Story = {
  name: 'Faible emphase',
  parameters: componentSource(
    "import { Button } from '@dudaloglobal/d-ui';",
    `<Button variant="ghost">Par défaut</Button>
<Button variant="ghost" disabled>
  Désactivé
</Button>
<Button variant="ghost" loading>
  Enregistrement
</Button>
<Button variant="ghost" icon={plus}>
  Avec icône
</Button>`,
    plusIconSource,
  ),
  render: (_, { globals }) => (
    <EmphasisUseCases
      copy={buttonCopy(docsLocale(globals.locale))}
      variant="ghost"
      includeSplit={false}
    />
  ),
};

export const Soft: Story = {
  name: 'Teinté (soft)',
  parameters: componentSource(
    "import { Button } from '@dudaloglobal/d-ui';",
    `<Button variant="soft">Partager</Button>
<Button variant="soft" disabled>
  Désactivé
</Button>
<Button variant="soft" loading>
  Relance en cours
</Button>
<Button variant="soft" icon={plus}>
  Relancer
</Button>`,
    plusIconSource,
  ),
  render: (_, { globals }) => (
    <EmphasisUseCases
      copy={buttonCopy(docsLocale(globals.locale))}
      variant="soft"
      includeSplit={false}
    />
  ),
};

export const Destructive: Story = {
  name: 'Action irréversible',
  parameters: componentSource(
    "import { Button, IconButton } from '@dudaloglobal/d-ui';",
    `<Button variant="destructive">Supprimer</Button>
<Button variant="destructive" disabled>
  Désactivé
</Button>
<Button variant="destructive" loading>
  Enregistrement
</Button>
<Button variant="destructive" icon={plus}>
  Avec icône
</Button>
<Button variant="destructive" icon={plus} iconPosition="end">
  Avec icône
</Button>
<Button variant="destructive" size="sm">
  Supprimer
</Button>
<Button variant="destructive" size="lg">
  Supprimer
</Button>
<Button variant="destructive" fullWidth>
  Supprimer
</Button>
<IconButton variant="destructive" icon={plus} aria-label="Supprimer" />`,
    plusIconSource,
  ),
  render: (_, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return (
      <div className="flex flex-col gap-4">
        <UseCaseRow>
          <Button variant="destructive">{copy.remove}</Button>
          <Button variant="destructive" disabled>
            {copy.disabled}
          </Button>
          <Button variant="destructive" loading>
            {copy.saving}
          </Button>
          <Button variant="destructive" icon={<PlusIcon />}>
            {copy.withIcon}
          </Button>
          <Button variant="destructive" icon={<PlusIcon />} iconPosition="end">
            {copy.withIcon}
          </Button>
        </UseCaseRow>
        <UseCaseRow>
          <Button variant="destructive" size="sm">
            {copy.remove}
          </Button>
          <Button variant="destructive" size="lg">
            {copy.remove}
          </Button>
          <Button variant="destructive" fullWidth>
            {copy.remove}
          </Button>
          <IconButton
            variant="destructive"
            icon={<PlusIcon />}
            aria-label={copy.remove}
          />
        </UseCaseRow>
      </div>
    );
  },
};

export const AsLink: Story = {
  name: 'Lien habillé en bouton',
  parameters: componentSource(
    "import { Button, IconButton } from '@dudaloglobal/d-ui';",
    `<Button href="/cours">Retour</Button>
<Button href="/cours" disabled>
  Désactivé
</Button>
<Button href="/cours" loading>
  Enregistrement
</Button>
<Button href="/cours" icon={plus}>
  Avec icône
</Button>
<Button href="/cours" icon={plus} iconPosition="end">
  Avec icône
</Button>
<Button
  href="https://example.com"
  external
  target="_blank"
  rel="noopener noreferrer"
  externalLabel="(ouvre dans un nouvel onglet)"
>
  Ouvrir le cours
</Button>
<IconButton
  href="https://example.com"
  external
  externalLabel="(ouvre dans un nouvel onglet)"
  icon={plus}
  aria-label="Ouvrir le cours"
/>
<Button href="/cours" variant="secondary">Retour</Button>
<Button href="/cours" variant="ghost">Retour</Button>
<Button href="/cours" size="sm">Retour</Button>
<Button href="/cours" size="lg">Retour</Button>
<Button href="/cours" fullWidth>Retour</Button>`,
    plusIconSource,
  ),
  render: (_, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return (
      <div className="flex w-full flex-col gap-4">
        <UseCaseRow>
          <Button href="/cours">{copy.back}</Button>
          <Button href="/cours" disabled>
            {copy.disabled}
          </Button>
          <Button href="/cours" loading>
            {copy.saving}
          </Button>
          <Button href="/cours" icon={<PlusIcon />}>
            {copy.withIcon}
          </Button>
          <Button href="/cours" icon={<PlusIcon />} iconPosition="end">
            {copy.withIcon}
          </Button>
          <Button
            href="https://example.com"
            external
            target="_blank"
            rel="noopener noreferrer"
            externalLabel={copy.externalLabel}
          >
            {copy.openCourse}
          </Button>
          <IconButton
            href="https://example.com"
            external
            externalLabel={copy.externalLabel}
            icon={<PlusIcon />}
            aria-label={copy.openCourse}
          />
        </UseCaseRow>
        <UseCaseRow>
          <Button href="/cours" variant="secondary">
            {copy.back}
          </Button>
          <Button href="/cours" variant="ghost">
            {copy.back}
          </Button>
          <Button href="/cours" size="sm">
            {copy.back}
          </Button>
          <Button href="/cours" size="lg">
            {copy.back}
          </Button>
        </UseCaseRow>
        <FillRow>
          <Button href="/cours" fullWidth>
            {copy.back}
          </Button>
        </FillRow>
      </div>
    );
  },
};

export const SmallSize: Story = {
  name: 'Petite taille',
  parameters: componentSource(
    "import { Button } from '@dudaloglobal/d-ui';",
    `<Button size="sm">Par défaut</Button>
<Button size="sm" variant="secondary">
  Par défaut
</Button>
<Button size="sm" variant="ghost">
  Par défaut
</Button>`,
  ),
  render: (_, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return (
      <div className="flex flex-col gap-4">
        <EmphasisUseCases copy={copy} size="sm" />
        <EmphasisUseCases copy={copy} variant="secondary" size="sm" />
        <EmphasisUseCases copy={copy} variant="ghost" size="sm" includeSplit={false} />
      </div>
    );
  },
};

export const FullWidth: Story = {
  name: 'Pleine largeur',
  parameters: componentSource(
    "import { Button } from '@dudaloglobal/d-ui';",
    `<Button fullWidth>Bouton pleine largeur</Button>
<Button fullWidth variant="secondary">
  Deux boutons pleine largeur
</Button>
<Button fullWidth variant="secondary">
  Deux boutons pleine largeur
</Button>`,
  ),
  render: (_, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return (
      <div className="flex w-full flex-col gap-4">
        <FillRow>
          <Button fullWidth>{copy.fullWidthSingle}</Button>
        </FillRow>
        <FillRow>
          <Button fullWidth variant="secondary">
            {copy.fullWidthTwo}
          </Button>
          <Button fullWidth variant="secondary">
            {copy.fullWidthTwo}
          </Button>
        </FillRow>
        <FillRow>
          <Button fullWidth>{copy.fullWidthSingle}</Button>
          <Button variant="ghost">{copy.button}</Button>
        </FillRow>
      </div>
    );
  },
};

export const Loading: Story = {
  name: 'Chargement',
  parameters: componentSource(
    "import { Button, IconButton } from '@dudaloglobal/d-ui';",
    `<Button loading>Enregistrement</Button>
<Button loading variant="secondary">
  Enregistrement
</Button>
<Button loading variant="ghost">
  Enregistrement
</Button>
<IconButton loading icon={plus} aria-label="Ajouter" />
<Button loading loadingIndicator="bounce">
  Enregistrement
</Button>
<Button loading loadingIndicator="bounce" variant="secondary">
  Enregistrement
</Button>
<Button loading loadingIndicator="bounce" variant="ghost">
  Enregistrement
</Button>
<IconButton loading loadingIndicator="bounce" icon={plus} aria-label="Ajouter" />`,
    plusIconSource,
  ),
  render: (_, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return (
      <div className="flex flex-col gap-4">
        <UseCaseRow>
          <Button loading>{copy.saving}</Button>
          <Button loading variant="secondary">
            {copy.saving}
          </Button>
          <Button loading variant="ghost">
            {copy.saving}
          </Button>
          <IconButton loading icon={<PlusIcon />} aria-label={copy.add} />
        </UseCaseRow>
        <UseCaseRow>
          <Button loading loadingIndicator="bounce">
            {copy.saving}
          </Button>
          <Button loading loadingIndicator="bounce" variant="secondary">
            {copy.saving}
          </Button>
          <Button loading loadingIndicator="bounce" variant="ghost">
            {copy.saving}
          </Button>
          <IconButton
            loading
            loadingIndicator="bounce"
            icon={<PlusIcon />}
            aria-label={copy.add}
          />
        </UseCaseRow>
      </div>
    );
  },
};

export const IconOnly: Story = {
  name: 'Icône seule',
  parameters: componentSource(
    "import { IconButton } from '@dudaloglobal/d-ui';",
    `<IconButton icon={plus} aria-label="Ajouter" />
<IconButton variant="destructive" icon={plus} aria-label="Supprimer" />
<IconButton href="/cours" icon={plus} aria-label="Retour" />`,
    plusIconSource,
  ),
  render: (_, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return (
      <UseCaseRow>
        <IconButton icon={<PlusIcon />} aria-label={copy.add} />
        <IconButton variant="destructive" icon={<PlusIcon />} aria-label={copy.remove} />
        <IconButton href="/cours" icon={<PlusIcon />} aria-label={copy.back} />
      </UseCaseRow>
    );
  },
};

const RADII: ButtonRadius[] = ['none', 'sm', 'md', 'lg', 'xl'];

export const Radius: Story = {
  name: 'Arrondi',
  parameters: componentSource(
    "import { Button } from '@dudaloglobal/d-ui';",
    `<Button radius="lg">Continuer</Button>`,
  ),
  render: (_, { globals }) => {
    const copy = buttonCopy(docsLocale(globals.locale));
    return (
      <UseCaseRow>
        {RADII.map((radius) => (
          <Button key={radius} radius={radius} variant="secondary">
            {radius}
          </Button>
        ))}
        <Button radius="lg">{copy.continue}</Button>
      </UseCaseRow>
    );
  },
};
