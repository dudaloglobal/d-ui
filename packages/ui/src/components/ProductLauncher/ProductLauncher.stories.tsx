import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { userEvent, within } from 'storybook/test';
import { Button } from '../Button/Button';
import { productLauncherArgTypes } from '../../../.storybook/arg-types';
import { docsLocale, productLauncherCopy } from '../../../.storybook/docs-locale';
import { componentSource } from '../../../.storybook/docs-source';
import { ProductLauncher, type ProductLauncherProps } from './ProductLauncher';
import {
  demoProducts,
  longNamesProducts,
  manyProducts,
  setUpProducts,
  unknownProducts,
  withoutAddressProducts,
} from '../../../.storybook/productLauncherDemo';

const importLauncher = "import { ProductLauncher } from '@dudaloglobal/d-ui';";

const meta = {
  title: 'Components/ProductLauncher',
  component: ProductLauncher,
  argTypes: productLauncherArgTypes,
  render: (args, { globals }) => render(args, globals),
  parameters: {
    layout: 'fullscreen',
    controls: {
      include: ['audience', 'loading', 'error', 'establishmentClosed', 'paymentPending'],
    },
  },
} satisfies Meta<typeof ProductLauncher>;

export default meta;
type Story = StoryObj<typeof meta>;

type RenderOptions = {
  /** Le panneau est ouvert dès l'arrivée (par défaut, pour la doc). */
  defaultOpen?: boolean;
  justify?: string;
  /** Côté de l'hôte où se trouve le bouton : en bas, le panneau s'ouvre vers le haut. */
  align?: string;
};

/** Hôte simulé : une barre d'application, et le panneau ouvert dès l'arrivée. */
function Host({
  children,
  justify = 'justify-end',
  align = 'items-start',
}: {
  children: React.ReactNode;
  justify?: string;
  align?: string;
}) {
  return (
    <div className={`flex min-h-[34rem] p-3 ${justify} ${align}`}>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}

/** Le pied que l'hôte fournit à un administrateur : l'offre et le lien d'abonnement. */
function adminFooter(copy: ReturnType<typeof productLauncherCopy>) {
  return (
    <>
      <span>{copy.footer}</span>
      <a href="#abonnement" className="text-link font-semibold">
        {copy.manage}
      </a>
    </>
  );
}

function render(
  args: ProductLauncherProps,
  globals: { locale?: unknown },
  { defaultOpen = true, justify, align }: RenderOptions = {},
) {
  const copy = productLauncherCopy(docsLocale(globals.locale));
  return (
    <Host justify={justify} align={align}>
      <ProductLauncher
        {...args}
        defaultOpen={defaultOpen}
        labels={args.labels ?? copy}
        footer={args.audience === 'admin' ? adminFooter(copy) : undefined}
      />
    </Host>
  );
}

const frCopy = productLauncherCopy('fr');

const footerPrelude = `const footer = (
    <>
        <span>${frCopy.footer}</span>
        <a href="#abonnement" className="text-link font-semibold">
            ${frCopy.manage}
        </a>
    </>
);`;

/**
 * « Show code » : le même `args` que le canvas, donc les mêmes propriétés. Ce
 * que `render()` ajoute (le pied de l'administrateur, `defaultOpen`) y est écrit
 * aussi ; `ProductLauncher.snippets.test.tsx` le garde.
 */
function launcherSource(
  args: ProductLauncherProps,
  { defaultOpen = true }: RenderOptions = {},
  prelude = '',
) {
  const admin = args.audience === 'admin';
  const attributes = [
    args.products.length === 0 ? 'products={[]}' : 'products={products}',
    args.audience ? `audience="${args.audience}"` : '',
    args.loading ? 'loading' : '',
    args.error ? 'error' : '',
    args.establishmentClosed ? 'establishmentClosed' : '',
    args.paymentPending ? 'paymentPending' : '',
    args.onSelectProduct ? 'onSelectProduct={open}' : '',
    args.onRetry ? 'onRetry={reload}' : '',
    args.placement ? `placement="${args.placement}"` : '',
    defaultOpen ? 'defaultOpen' : '',
    'labels={labels}',
    admin ? 'footer={footer}' : '',
  ].filter(Boolean);
  const code = `<ProductLauncher ${attributes.join(' ')} />`;
  const labelsNote = args.labels ? '' : "// labels : les textes de l'application";
  const lines = [admin ? footerPrelude : '', labelsNote, prelude]
    .filter(Boolean)
    .join('\n\n');
  return componentSource(importLauncher, code, lines);
}

type StoryOptions = { options?: RenderOptions; prelude?: string };

function story(
  args: ProductLauncherProps,
  name: string,
  { options, prelude }: StoryOptions = {},
): Story {
  return {
    name,
    args,
    parameters: launcherSource(args, options, prelude),
    ...(options ? { render: (a, { globals }) => render(a, globals, options) } : {}),
  };
}

const fromApi = '// products : la clé `products` de GET /me/entitlements';

export const Default: Story = story(
  { products: demoProducts.slice(0, 2) },
  'Par défaut',
  {
    prelude: fromApi,
  },
);

export const Member: Story = story(
  { products: demoProducts.slice(0, 2), audience: 'member', paymentPending: true },
  'Membre',
);

export const Admin: Story = story(
  { products: demoProducts, audience: 'admin' },
  'Administrateur',
);

export const MemberNotIncluded: Story = story(
  { products: demoProducts, audience: 'member' },
  'Membre, produits non inclus',
);

export const SearchNoResult: Story = {
  ...story({ products: demoProducts, audience: 'admin' }, 'Recherche sans résultat', {
    prelude:
      '// l’utilisateur saisit « zzz » dans la recherche : aucun produit ne correspond',
  }),
  play: async () => {
    const search = await within(document.body).findByRole('searchbox');
    await userEvent.type(search, 'zzz');
  },
};

export const SearchFinds: Story = {
  ...story({ products: manyProducts, audience: 'admin' }, 'Recherche avec résultat', {
    prelude:
      '// l’utilisateur saisit « Produit 5 » : le produit replié derrière « Plus de produits » apparaît',
  }),
  play: async () => {
    const search = await within(document.body).findByRole('searchbox');
    await userEvent.type(search, 'Produit 5');
  },
};

export const MoreProducts: Story = story(
  { products: manyProducts, audience: 'admin' },
  'Plus de produits',
);

export const MoreProductsExpanded: Story = {
  ...story({ products: manyProducts, audience: 'admin' }, 'Plus de produits, déplié', {
    prelude: '// l’utilisateur a cliqué sur « Plus de produits »',
  }),
  play: async ({ globals }) => {
    const copy = productLauncherCopy(docsLocale(globals.locale));
    const more = await within(document.body).findByRole('button', { name: copy.more });
    await userEvent.click(more);
  },
};

export const LongNames: Story = story(
  { products: longNamesProducts, audience: 'admin' },
  'Noms longs',
);

export const SetUpAndFailures: Story = story(
  { audience: 'admin', products: setUpProducts },
  'Mise en place et pannes',
);

export const SetUpMember: Story = story(
  { audience: 'member', products: setUpProducts },
  'Mise en place, membre',
);

export const PaymentPending: Story = story(
  { products: demoProducts, audience: 'admin', paymentPending: true },
  'Paiement attendu',
);

export const EstablishmentClosed: Story = story(
  { products: demoProducts, audience: 'admin', establishmentClosed: true },
  'Établissement fermé',
);

export const EstablishmentClosedMember: Story = story(
  { products: demoProducts, audience: 'member', establishmentClosed: true },
  'Établissement fermé, membre',
);

export const UnknownProduct: Story = story(
  { audience: 'admin', products: unknownProducts },
  'Produit inconnu du code',
  { prelude: '// products : un produit déclaré hier au catalogue, inconnu du code' },
);

export const PartialLabels: Story = story(
  {
    audience: 'member',
    products: demoProducts,
    labels: { trigger: 'Applications', search: 'Chercher une application' },
  },
  'Textes partiels',
  {
    prelude:
      "// deux textes seulement : le reste retombe sur l'anglais\nconst labels = { trigger: 'Applications', search: 'Chercher une application' };",
  },
);

export const WithoutAddress: Story = story(
  { products: withoutAddressProducts, onSelectProduct: () => undefined },
  'Sans adresse',
  { prelude: '// un produit sans href est un bouton qui appelle onSelectProduct' },
);

export const LinkWins: Story = story(
  { products: demoProducts.slice(0, 2), onSelectProduct: () => undefined },
  'Adresse et gestionnaire',
  {
    prelude:
      '// les produits ont un href : le lien l’emporte, onSelectProduct n’est pas appelé',
  },
);

export const AtRest: Story = story({ products: demoProducts }, 'Au repos', {
  options: { defaultOpen: false },
});

function ControlledDemo({
  args,
  globals,
}: {
  args: ProductLauncherProps;
  globals: { locale?: unknown };
}) {
  const copy = productLauncherCopy(docsLocale(globals.locale));
  const [open, setOpen] = useState(false);
  return (
    <Host>
      <Button variant="secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {copy.open}
      </Button>
      <ProductLauncher {...args} open={open} onOpenChange={setOpen} labels={copy} />
    </Host>
  );
}

export const Controlled: Story = {
  name: 'Contrôlé',
  args: { products: demoProducts },
  parameters: componentSource(
    "import { Button, ProductLauncher } from '@dudaloglobal/d-ui';",
    `<>
    <Button variant="secondary" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        ${frCopy.open}
    </Button>
    <ProductLauncher products={products} open={open} onOpenChange={setOpen} labels={labels} />
</>`,
    "// Échap et un clic à l'extérieur ferment le panneau : onOpenChange reçoit false\nconst [open, setOpen] = useState(false);",
  ),
  render: (args, { globals }) => <ControlledDemo args={args} globals={globals} />,
};

export const Placement: Story = story(
  { products: demoProducts, placement: 'bottom-start' },
  'Placement',
  { options: { defaultOpen: true, justify: 'justify-start' } },
);

export const PlacementTop: Story = story(
  { products: demoProducts, placement: 'top-end' },
  'Placement vers le haut',
  { options: { defaultOpen: true, align: 'items-end' } },
);

export const WithFooter: Story = story(
  { products: demoProducts.slice(0, 2), audience: 'admin' },
  'Avec un pied',
);

export const LoadingWithFooter: Story = story(
  { products: [], loading: true, audience: 'admin' },
  'Chargement avec un pied',
);

export const Loading: Story = story(
  { products: [], loading: true, audience: 'member' },
  'Chargement',
);

export const ErrorState: Story = story(
  { products: [], error: true, audience: 'member' },
  'Erreur',
);

export const ErrorAdmin: Story = story(
  { products: [], error: true, audience: 'admin' },
  'Erreur, administrateur',
);

export const ErrorWithRetry: Story = story(
  { products: [], error: true, onRetry: () => undefined, audience: 'member' },
  'Erreur avec réessai',
);

export const EmptyList: Story = story({ products: [], audience: 'member' }, 'Liste vide');
