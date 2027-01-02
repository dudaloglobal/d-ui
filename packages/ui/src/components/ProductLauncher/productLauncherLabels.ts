import type { ProductLauncherReason } from './productLauncherProducts';

export type ProductLauncherLabels = {
  /** Nom accessible du lanceur. */
  trigger: string;
  search: string;
  noResult: string;
  more: string;
  less: string;
  add: string;
  notIncluded: string;
  memberHint: string;
  paymentPending: string;
  empty: string;
  error: string;
  retry: string;
  loading: string;
  /** Raison affichée sous un produit grisé, pour l'administrateur. */
  reasonAdmin: Record<ProductLauncherReason, string>;
  /** Idem pour un membre : renvoie vers l'administrateur, sans détail. */
  reasonMember: Record<ProductLauncherReason, string>;
};

export type ProductLauncherLabelsInput = Partial<
  Omit<ProductLauncherLabels, 'reasonAdmin' | 'reasonMember'>
> & {
  reasonAdmin?: Partial<ProductLauncherLabels['reasonAdmin']>;
  reasonMember?: Partial<ProductLauncherLabels['reasonMember']>;
};

/** Repli accessible en anglais ; l'application hôte passe ses propres textes. */
export const defaultLabels: ProductLauncherLabels = {
  trigger: 'Dudalo products',
  search: 'Search a Dudalo product',
  noResult: 'No product found.',
  more: 'More products',
  less: 'Fewer products',
  add: 'Add to your institution',
  notIncluded: 'Not included in your institution',
  memberHint: 'To add a product, contact your administrator.',
  paymentPending: 'A payment is awaited.',
  empty: 'No product to show.',
  error: 'The products could not be loaded.',
  retry: 'Try again',
  loading: 'Loading products',
  reasonAdmin: {
    pending: 'Being set up',
    failed: 'To check, contact the Dudalo team',
    suspended: 'Suspended',
    closed: 'Closed',
    unavailable: 'Unavailable, contact the Dudalo team',
    establishmentClosed: 'Institution closed',
  },
  reasonMember: {
    pending: 'Being set up',
    failed: 'Unavailable, ask your administrator',
    suspended: 'Unavailable, ask your administrator',
    closed: 'Unavailable, ask your administrator',
    unavailable: 'Unavailable, ask your administrator',
    establishmentClosed: 'Unavailable, ask your administrator',
  },
};

/** Une valeur `undefined` passée par l'appelant ne doit pas effacer le repli. */
function definedOnly<T extends object>(input: T | undefined): Partial<T> {
  return Object.fromEntries(
    Object.entries(input ?? {}).filter(([, value]) => value !== undefined),
  ) as Partial<T>;
}

export function mergeLabels(
  input: ProductLauncherLabelsInput | undefined,
): ProductLauncherLabels {
  const { reasonAdmin, reasonMember, ...texts } = definedOnly(input);
  return {
    ...defaultLabels,
    ...texts,
    reasonAdmin: { ...defaultLabels.reasonAdmin, ...definedOnly(reasonAdmin) },
    reasonMember: { ...defaultLabels.reasonMember, ...definedOnly(reasonMember) },
  };
}
