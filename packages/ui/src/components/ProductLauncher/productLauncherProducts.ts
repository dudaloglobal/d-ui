import { UI_COLORS, type UiColor } from '../../lib/uiScale';

/**
 * Où en est un produit chez l'établissement. Valeurs de `status` rendues par
 * l'API (`GET /me/entitlements`, clé `products`). Une valeur inconnue du
 * composant est traitée comme « indisponible » : jamais comme ouverte.
 */
export type ProductLauncherStatus =
  | 'active'
  | 'provisioning'
  | 'pending'
  | 'awaiting_commission'
  | 'suspended'
  | 'failed'
  | 'closed'
  | 'not_declared'
  | 'not_managed';

export type ProductLauncherProduct = {
  /** Clé stable du produit, déclarée au catalogue de l'API. */
  key: string;
  /** Nom lu au catalogue : le composant ne connaît aucun nom de produit. */
  name: string;
  /** Résumé lu au catalogue ; sert aussi à la recherche. */
  summary?: string;
  status: ProductLauncherStatus | (string & {});
  /** Le produit est dans les droits de l'établissement. */
  included: boolean;
  /** Adresse d'ouverture, fournie par l'application hôte. */
  href?: string;
};

/** `unavailable` : visible, grisé, avec la raison. `hidden` : jamais affiché. */
export type ProductLauncherSection = 'open' | 'add' | 'unavailable' | 'hidden';

export type ProductLauncherReason =
  'pending' | 'failed' | 'suspended' | 'closed' | 'unavailable' | 'establishmentClosed';

export type ProductLauncherEntry = {
  product: ProductLauncherProduct;
  section: ProductLauncherSection;
  reason?: ProductLauncherReason;
};

const PENDING = new Set(['provisioning', 'pending', 'awaiting_commission']);

/**
 * Range un produit dans une section. Un seul endroit décide : l'état reçu de
 * l'API, rien d'autre. Le composant ne présume jamais qu'un produit est
 * ouvert.
 */
export function classifyProduct(
  product: ProductLauncherProduct,
  establishmentClosed: boolean,
): ProductLauncherEntry {
  const { status, included } = product;

  // Déclaré, rien n'est mis en place : ne se montre jamais comme actif.
  if (status === 'not_managed') return { product, section: 'hidden' };
  if (establishmentClosed) {
    return { product, section: 'unavailable', reason: 'establishmentClosed' };
  }
  // `not_declared` : l'API ne met rien en place sans déclaration, même pour une
  // offre non composée. Le produit n'est donc jamais ouvert, `included` ou non :
  // il reste à ajouter, jamais un lien mort.
  if (status === 'not_declared' || (!included && status === 'active')) {
    return { product, section: 'add' };
  }
  if (status === 'active') return { product, section: 'open' };
  if (PENDING.has(status)) return { product, section: 'unavailable', reason: 'pending' };
  if (status === 'failed') return { product, section: 'unavailable', reason: 'failed' };
  if (status === 'suspended')
    return { product, section: 'unavailable', reason: 'suspended' };
  if (status === 'closed') return { product, section: 'unavailable', reason: 'closed' };
  // Un état que le composant ne connaît pas : jamais ouvert, et jamais présenté
  // comme « fermé » alors qu'on ne sait pas ce qu'il est.
  return { product, section: 'unavailable', reason: 'unavailable' };
}

/** Minuscules, sans accents : « Etudiants » trouve « Étudiants ». */
function normalizeSearch(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
}

export function matchesSearch(product: ProductLauncherProduct, query: string): boolean {
  const needle = normalizeSearch(query);
  if (needle === '') return true;
  return normalizeSearch(`${product.name} ${product.summary ?? ''}`).includes(needle);
}

/**
 * Teintes d'identité : jamais `warning` ni `danger`, couleurs d'état. Un
 * produit actif teinté en ambre ou en rouge se lirait « en erreur ». Avec peu
 * de teintes, c'est la lettre du monogramme qui distingue les produits.
 */
const MONOGRAM_COLORS: readonly UiColor[] = UI_COLORS.filter(
  (color) => color !== 'neutral' && color !== 'warning' && color !== 'danger',
);

/**
 * Teinte stable déduite de la clé : un produit inconnu du code a toujours la
 * même couleur, sans table de produits.
 */
export function colorForKey(key: string): UiColor {
  let hash = 0;
  for (const char of key) hash = (hash * 31 + char.codePointAt(0)!) >>> 0;
  return MONOGRAM_COLORS[hash % MONOGRAM_COLORS.length]!;
}

/**
 * Initiale du dernier mot du nom : les noms du catalogue commencent tous par
 * la marque (« Dudalo … »), c'est le dernier mot qui distingue le produit.
 */
export function monogram(name: string): string {
  const words = name.trim().split(/\s+/);
  const [first] = [...(words.at(-1) ?? '')];
  return first ? first.toLocaleUpperCase() : '?';
}
