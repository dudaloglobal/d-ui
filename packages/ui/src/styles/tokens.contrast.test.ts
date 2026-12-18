import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Garde-fou WCAG 2.2 AA sur les tokens de couleur.
 *
 * Une palette peut changer (charte de marque, thème client) ; les *rôles*, eux,
 * sont figés dans chaque composant. Ce test vérifie les rôles, pas les valeurs :
 * il échoue le jour où une nouvelle palette casse un rapport de contraste,
 * au lieu de le laisser découvrir en audit d'accessibilité.
 *
 * Voir docs/accessibility.md et docs/tokens.md.
 */

type Tokens = Record<string, string>;

/**
 * Le plugin Tailwind intercepte les imports CSS, y compris `?raw` : on lit le
 * fichier sur disque. Vitest s'exécute depuis `packages/ui`, la seconde entrée
 * couvre un lancement depuis la racine du monorepo.
 */
function readTokensCss(): string {
  const candidates = [
    resolve(process.cwd(), 'src/styles/tokens.css'),
    resolve(process.cwd(), 'packages/ui/src/styles/tokens.css'),
  ];

  const found = candidates.find((candidate) => existsSync(candidate));
  if (!found) {
    throw new Error(`tokens.css introuvable. Cherché dans : ${candidates.join(', ')}`);
  }

  return readFileSync(found, 'utf8');
}

const TOKENS_CSS = readTokensCss();

function parseRules(css: string): Array<{ selector: string; tokens: Tokens }> {
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules: Array<{ selector: string; tokens: Tokens }> = [];

  for (const match of withoutComments.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    const selector = (match[1] ?? '').trim();
    const body = match[2] ?? '';
    const tokens: Tokens = {};

    for (const declaration of body.split(';')) {
      const separator = declaration.indexOf(':');
      if (separator === -1) continue;
      const name = declaration.slice(0, separator).trim();
      if (!name.startsWith('--')) continue;
      tokens[name] = declaration.slice(separator + 1).trim();
    }

    rules.push({ selector, tokens });
  }

  return rules;
}

const rules = parseRules(TOKENS_CSS);

const light: Tokens = Object.assign(
  {},
  ...rules.filter((rule) => rule.selector.includes(':root')).map((rule) => rule.tokens),
);

const dark: Tokens = {
  ...light,
  ...(rules.find((rule) => rule.selector.includes("'dark'"))?.tokens ?? {}),
};

function channel(value: number): number {
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string): number {
  const normalized = hex.trim().replace('#', '');
  const expanded =
    normalized.length === 3
      ? normalized
          .split('')
          .map((c) => c + c)
          .join('')
      : normalized;

  if (!/^[0-9a-f]{6}$/i.test(expanded)) {
    throw new Error(`Couleur non hexadécimale : "${hex}"`);
  }

  const component = (offset: number) =>
    channel(Number.parseInt(expanded.slice(offset, offset + 2), 16) / 255);

  return 0.2126 * component(0) + 0.7152 * component(2) + 0.0722 * component(4);
}

function contrast(a: string, b: string): number {
  const first = luminance(a);
  const second = luminance(b);

  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/**
 * `ratio` suit WCAG 2.2 AA :
 * 4.5:1 pour le texte (1.4.3), 3:1 pour les éléments non textuels (1.4.11).
 */
const REQUIREMENTS = [
  { fg: 'fg', bg: 'bg', ratio: 4.5, rule: '1.4.3 texte courant' },
  { fg: 'fg', bg: 'canvas', ratio: 4.5, rule: '1.4.3 texte sur fond de page' },
  { fg: 'fg', bg: 'surface-muted', ratio: 4.5, rule: '1.4.3 texte sur surface' },
  {
    fg: 'fg',
    bg: 'surface-header',
    ratio: 4.5,
    rule: '1.4.3 texte sur en-tête de tableau',
  },
  { fg: 'fg-muted', bg: 'bg', ratio: 4.5, rule: '1.4.3 texte secondaire' },
  {
    fg: 'fg-muted',
    bg: 'canvas',
    ratio: 4.5,
    rule: '1.4.3 texte secondaire sur fond de page',
  },
  {
    fg: 'fg-muted',
    bg: 'surface-muted',
    ratio: 4.5,
    rule: '1.4.3 texte secondaire sur surface',
  },
  {
    fg: 'fg-muted',
    bg: 'surface-header',
    ratio: 4.5,
    rule: '1.4.3 texte secondaire sur en-tête de tableau',
  },
  { fg: 'on-brand', bg: 'brand', ratio: 4.5, rule: '1.4.3 texte sur marque' },
  { fg: 'link', bg: 'bg', ratio: 4.5, rule: '1.4.3 lien' },
  { fg: 'link', bg: 'surface-muted', ratio: 4.5, rule: '1.4.3 lien sur surface' },
  { fg: 'link-visited', bg: 'bg', ratio: 4.5, rule: '1.4.3 lien visité' },
  { fg: 'danger', bg: 'bg', ratio: 4.5, rule: "1.4.3 message d'erreur" },
  {
    fg: 'danger',
    bg: 'surface-muted',
    ratio: 4.5,
    rule: "1.4.3 message d'erreur sur surface",
  },
  { fg: 'on-danger', bg: 'danger', ratio: 4.5, rule: '1.4.3 texte sur danger' },
  { fg: 'border', bg: 'bg', ratio: 3, rule: '1.4.11 frontière de contrôle' },
  { fg: 'border', bg: 'canvas', ratio: 3, rule: '1.4.11 frontière sur fond de page' },
  {
    fg: 'border',
    bg: 'surface-muted',
    ratio: 3,
    rule: '1.4.11 frontière sur surface',
  },
  {
    fg: 'line-control',
    bg: 'bg',
    ratio: 3,
    rule: '1.4.11 frontière de contrôle (line-control)',
  },
  {
    fg: 'line-control',
    bg: 'canvas',
    ratio: 3,
    rule: '1.4.11 line-control sur fond de page',
  },
  {
    fg: 'line-control',
    bg: 'surface-muted',
    ratio: 3,
    rule: '1.4.11 line-control sur surface',
  },
  { fg: 'focus', bg: 'bg', ratio: 3, rule: '1.4.11 anneau de focus' },
  {
    fg: 'focus',
    bg: 'canvas',
    ratio: 3,
    rule: '1.4.11 anneau de focus sur fond de page',
  },
  {
    fg: 'focus',
    bg: 'surface-muted',
    ratio: 3,
    rule: '1.4.11 anneau de focus sur surface',
  },
] as const;

const THEMES = [
  { name: 'light', tokens: light },
  { name: 'dark', tokens: dark },
] as const;

describe('tokens de couleur — WCAG 2.2 AA', () => {
  it('déclare les deux thèmes', () => {
    expect(Object.keys(light).length).toBeGreaterThan(0);
    expect(dark['--d-ui-color-bg']).not.toBe(light['--d-ui-color-bg']);
  });

  for (const theme of THEMES) {
    for (const requirement of REQUIREMENTS) {
      const label = `${theme.name} — ${requirement.fg} sur ${requirement.bg} ≥ ${requirement.ratio}:1 (${requirement.rule})`;

      it(label, () => {
        const foreground = theme.tokens[`--d-ui-color-${requirement.fg}`];
        const background = theme.tokens[`--d-ui-color-${requirement.bg}`];

        if (!foreground || !background) {
          throw new Error(
            `token manquant dans le thème ${theme.name} : --d-ui-color-${
              foreground ? requirement.bg : requirement.fg
            }`,
          );
        }

        const ratio = contrast(foreground, background);

        expect(
          Number(ratio.toFixed(2)),
          `${foreground} sur ${background} donne ${ratio.toFixed(2)}:1`,
        ).toBeGreaterThanOrEqual(requirement.ratio);
      });
    }
  }
});

/**
 * Design soft (DS2, extension) : les états ne sont plus portés par un contour
 * coloré mais par un aplat teinté — fond de l'état à 8 % (badge) sur `bg`,
 * texte dans la couleur de l'état — et la couleur du lien se lit sur
 * `brand-subtle` (principale à 10 %). Ces fonds sont calculés par `color-mix`,
 * que le parseur ci-dessus ne sait pas lire : on les recompose ici.
 *
 * `focus` suit `--d-ui-color-focus` (et non la couleur principale brute) :
 * on le vérifie sur les trois thèmes de tenant, dont un tenant très clair où
 * la principale seule serait invisible. Voir SPEC design-soft et docs/tokens.md.
 */
type Rgb = [number, number, number];

function rgb(hex: string): Rgb {
  const normalized = hex.trim().replace('#', '');
  const expanded =
    normalized.length === 3
      ? normalized
          .split('')
          .map((c) => c + c)
          .join('')
      : normalized;

  if (!/^[0-9a-f]{6}$/i.test(expanded)) {
    throw new Error(`Couleur non hexadécimale : "${hex}"`);
  }

  return [0, 2, 4].map((offset) =>
    Number.parseInt(expanded.slice(offset, offset + 2), 16),
  ) as Rgb;
}

function relativeLuminance([r, g, b]: Rgb): number {
  return (
    0.2126 * channel(r / 255) + 0.7152 * channel(g / 255) + 0.0722 * channel(b / 255)
  );
}

function contrastRgb(a: Rgb, b: Rgb): number {
  const first = relativeLuminance(a);
  const second = relativeLuminance(b);

  return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
}

/**
 * `color-mix(in srgb, color percent%, base)` sur une `base` opaque : mélange
 * linéaire des canaux sRGB encodés, sans requantification sur 8 bits (on reste
 * en flottant pour coller aux valeurs mesurées sur la maquette).
 */
function mixOver(color: string, percent: number, base: string): Rgb {
  const [fr, fg, fb] = rgb(color);
  const [br, bg, bb] = rgb(base);
  const weight = percent / 100;
  const blend = (foreground: number, background: number) =>
    foreground * weight + background * (1 - weight);

  return [blend(fr, br), blend(fg, bg), blend(fb, bb)];
}

/** Lit un jeton requis : échoue clairement si le thème ne le déclare pas. */
function need(tokens: Tokens, name: string): string {
  const value = tokens[name];
  if (value === undefined) {
    throw new Error(`token manquant : ${name}`);
  }
  return value;
}

/**
 * Thèmes de tenant éprouvés : le Dudalo par défaut (jetons), un tenant très
 * clair (principale `#7dd3fc` trop pâle pour servir de `focus` ou de `link`,
 * d'où un `link`/`focus` assombri) et un tenant très foncé.
 */
type TenantBrand = { name: string; brand: string; link: string; focus: string };

function tenantsFor(themeName: 'light' | 'dark', tokens: Tokens): TenantBrand[] {
  const dudalo: TenantBrand = {
    name: 'Dudalo',
    brand: need(tokens, '--d-ui-color-brand'),
    link: need(tokens, '--d-ui-color-link'),
    focus: need(tokens, '--d-ui-color-focus'),
  };

  const extra: TenantBrand[] =
    themeName === 'light'
      ? [
          { name: 'tenant clair', brand: '#7dd3fc', link: '#0369a1', focus: '#0369a1' },
          { name: 'tenant foncé', brand: '#1e3a8a', link: '#1e3a8a', focus: '#1e3a8a' },
        ]
      : [
          { name: 'tenant clair', brand: '#7dd3fc', link: '#7dd3fc', focus: '#7dd3fc' },
          { name: 'tenant foncé', brand: '#93c5fd', link: '#93c5fd', focus: '#93c5fd' },
        ];

  return [dudalo, ...extra];
}

const STATES = ['success', 'warning', 'danger', 'info'] as const;

describe('design soft — aplats teintés, surface-raised et thèmes de tenant', () => {
  for (const theme of THEMES) {
    const bg = need(theme.tokens, '--d-ui-color-bg');
    const canvas = need(theme.tokens, '--d-ui-color-canvas');
    const raised = need(theme.tokens, '--d-ui-color-surface-raised');

    it(`${theme.name} — surface-raised est déclarée`, () => {
      expect(raised).toMatch(/^#[0-9a-f]{6}$/i);
    });

    // Badge : texte de l'état sur son aplat à 8 % sur `bg` (1.4.3 texte).
    for (const state of STATES) {
      it(`${theme.name} — badge ${state} : texte sur aplat 8 % ≥ 4.5:1`, () => {
        const color = need(theme.tokens, `--d-ui-color-${state}`);
        const ratio = contrastRgb(rgb(color), mixOver(color, 8, bg));
        expect(
          Number(ratio.toFixed(2)),
          `${state} sur son aplat 8 % donne ${ratio.toFixed(2)}:1`,
        ).toBeGreaterThanOrEqual(4.5);
      });
    }

    // Texte et texte secondaire sur une surface flottante (menu, toast, modal).
    for (const role of ['fg', 'fg-muted'] as const) {
      it(`${theme.name} — ${role} sur surface-raised ≥ 4.5:1`, () => {
        const ratio = contrastRgb(
          rgb(need(theme.tokens, `--d-ui-color-${role}`)),
          rgb(raised),
        );
        expect(Number(ratio.toFixed(2))).toBeGreaterThanOrEqual(4.5);
      });
    }

    // Par thème de tenant : lien sur `brand-subtle` (1.4.3) et focus (1.4.11).
    for (const tenant of tenantsFor(theme.name, theme.tokens)) {
      it(`${theme.name} / ${tenant.name} — lien sur brand-subtle ≥ 4.5:1`, () => {
        const ratio = contrastRgb(rgb(tenant.link), mixOver(tenant.brand, 10, bg));
        expect(
          Number(ratio.toFixed(2)),
          `lien ${tenant.link} sur brand-subtle donne ${ratio.toFixed(2)}:1`,
        ).toBeGreaterThanOrEqual(4.5);
      });

      it(`${theme.name} / ${tenant.name} — focus sur bg ≥ 3:1`, () => {
        const ratio = contrastRgb(rgb(tenant.focus), rgb(bg));
        expect(Number(ratio.toFixed(2))).toBeGreaterThanOrEqual(3);
      });

      it(`${theme.name} / ${tenant.name} — focus sur canvas ≥ 3:1`, () => {
        const ratio = contrastRgb(rgb(tenant.focus), rgb(canvas));
        expect(Number(ratio.toFixed(2))).toBeGreaterThanOrEqual(3);
      });
    }
  }
});

/**
 * Les jetons dérivés d'un thème (aplat `brand-subtle`, halo de focus, rayons)
 * doivent s'appliquer en clair ET en sombre. Une propriété custom est
 * substituée là où elle est déclarée : si elle ne l'était que dans le bloc
 * clair (`:root, [data-d-ui-theme='light']`), un sous-arbre sombre garderait sa
 * valeur claire. On vérifie donc qu'elles vivent sur un sélecteur thémé
 * universel (`:root, [data-d-ui-theme]`), qui atteint les deux thèmes.
 */
describe('design soft — jetons dérivés déclarés pour les deux thèmes', () => {
  const universal = rules.find(
    (rule) =>
      rule.selector.includes('[data-d-ui-theme]') && !rule.selector.includes("='"),
  );

  const derivedTokens = [
    '--d-ui-color-brand-subtle',
    '--d-ui-shadow-focus',
    '--d-ui-radius-control',
    '--d-ui-radius-xs',
    '--d-ui-radius-inner',
    '--d-ui-radius-card',
    '--d-ui-radius-panel',
    '--d-ui-radius-md',
  ];

  it('déclare un sélecteur thémé universel (`:root, [data-d-ui-theme]`)', () => {
    expect(universal, 'règle `:root, [data-d-ui-theme]` introuvable').toBeDefined();
  });

  for (const token of derivedTokens) {
    it(`${token} vit sur le sélecteur universel, pas seulement en clair`, () => {
      expect(universal?.tokens[token]).toBeDefined();
    });
  }
});
