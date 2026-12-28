import type { ProductLauncherProduct } from '../src/components/ProductLauncher/productLauncherProducts';

/** Données de démonstration : en production, elles viennent de `GET /me/entitlements`. */
export const demoProducts: ProductLauncherProduct[] = [
  {
    key: 'lms',
    name: 'Dudalo LMS',
    summary: 'Cours, ressources et suivi pédagogique.',
    status: 'active',
    included: true,
    href: '#lms',
  },
  {
    key: 'academy',
    name: 'Dudalo Académie',
    summary: 'Créez et vendez vos cours en ligne.',
    status: 'active',
    included: true,
    href: '#academy',
  },
  {
    key: 'agents',
    name: 'Dudalo Agents',
    summary: 'Des assistants pour votre équipe.',
    status: 'not_declared',
    included: false,
  },
];

export const manyProducts: ProductLauncherProduct[] = [
  ...demoProducts.slice(0, 2),
  ...Array.from({ length: 5 }, (_, index) => ({
    key: `produit-${index}`,
    name: `Produit ${index + 1}`,
    summary: 'Un produit déclaré au catalogue.',
    status: 'active',
    included: true,
    href: `#produit-${index}`,
  })),
];

export const setUpProducts: ProductLauncherProduct[] = [
  { key: 'lms', name: 'Dudalo LMS', status: 'pending', included: true },
  { key: 'academy', name: 'Dudalo Académie', status: 'failed', included: true },
  { key: 'meet', name: 'Dudalo Meet', status: 'suspended', included: true },
  { key: 'agents', name: 'Dudalo Agents', status: 'closed', included: true },
];

export const unknownProducts: ProductLauncherProduct[] = [
  {
    key: 'quantum-x',
    name: 'Dudalo Quantique',
    summary: 'Déclaré hier au catalogue.',
    status: 'active',
    included: true,
    href: '#quantum',
  },
];

export const withoutAddressProducts: ProductLauncherProduct[] = demoProducts.map(
  (product) => ({
    ...product,
    href: undefined,
  }),
);

/** Noms et résumés longs : la grille à cinq colonnes les fait passer à la ligne. */
export const longNamesProducts: ProductLauncherProduct[] = [
  {
    key: 'gestion',
    name: 'Gestion-pédagogique-et-administrative',
    summary: 'Un nom sans espace, plus long que sa colonne.',
    status: 'active',
    included: true,
    href: '#gestion',
  },
  {
    key: 'evaluations',
    name: 'Évaluations et délibérations des examens',
    summary: 'Un nom de plusieurs mots.',
    status: 'active',
    included: true,
    href: '#evaluations',
  },
  {
    key: 'agents',
    name: 'Assistants intelligents pour toute votre équipe',
    status: 'failed',
    included: true,
  },
];
