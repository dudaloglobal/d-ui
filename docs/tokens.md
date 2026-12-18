# Tokens CSS

Les hex vivent **uniquement** dans `packages/ui/src/styles/tokens.css`. Les composants n’utilisent jamais un `#rgb` pour une couleur sémantique.

## Contrat de nommage

`--d-ui-<famille>-<rôle>` — exemple `--d-ui-color-brand`.

Light : `:root` + `[data-d-ui-theme='light']`.  
Dark : `[data-d-ui-theme='dark']`.

## Ajouter un token

1. Déclarer la variable light **et** dark dans `tokens.css`.
2. L’exposer dans `@theme inline` (`packages/ui/src/styles/index.css`) si un utilitaire Tailwind interne en a besoin.
3. Ajouter le nom dans `packages/ui/src/tokens/names.ts`.
4. Documenter le contraste si c’est une paire texte/fond.

Ne pas exposer les classes Tailwind (`bg-brand`, …) aux apps : elles ne font pas partie du contrat.

## Traits et contrôles (v2, 16/12/2026)

Depuis la refonte v2, les traits sont séparés par rôle. Un seul jeton par rôle, sans doublon.

| Jeton                             | Clair     | Sombre    | Usage                                                            |
| --------------------------------- | --------- | --------- | ---------------------------------------------------------------- |
| `--d-ui-color-line`               | `#e4e4e7` | `#2a2a2e` | Contour de surface : carte, tableau, puce, menu, modal           |
| `--d-ui-color-line-subtle`        | `#efeff1` | `#232326` | Séparateurs de lignes et de sections                             |
| `--d-ui-color-line-control`       | `#8a8a93` | `#71717a` | Frontière de contrôle au repos (champ, liste, bouton secondaire) |
| `--d-ui-color-line-control-hover` | `#71717a` | `#8a8a93` | Même contrôle au survol (un cran plus marqué)                    |
| `--d-ui-color-border`             | `#64748b` | `#94a3b8` | **Réservé** aux cases à cocher, boutons radio et interrupteurs   |
| `--d-ui-color-border-subtle`      | alias     | alias     | Alias historique de `line-subtle` (une seule source)             |
| `--d-ui-color-canvas`             | `#fafafa` | `#111113` | Fond de page, derrière les cartes                                |
| `--d-ui-color-surface-header`     | `#f6f6f7` | `#1d1d20` | En-tête de tableau en aplat (plus de ligne foncée dessous)       |

- `line` et `line-subtle` sont des traits **décoratifs** : le seuil 3:1 du critère 1.4.11 ne s'y applique pas.
- `line-control`, `border` et `focus` sont des **frontières de contrôle** : ≥ 3:1 vérifié par `tokens.contrast.test.ts` sur `bg`, `canvas` et `surface-muted`.
- `line-control-hover` reprend, par thème, l'autre valeur de l'échelle neutre (≥ 3:1 des deux côtés).

## Design soft (DS2, 18/12/2026)

Surfaces blanches détachées du fond par une ombre douce et un trait `line`, arrondis dérivés d'un seul réglage, états portés par des aplats teintés plutôt que par des contours. Aucun jeton supprimé ni renommé.

### Arrondis

Un seul réglage, `--d-ui-radius-control` (8 px, surchargé par l'arrondi du tenant) ; les autres en dérivent par `calc()`. Jamais d'arrondi écrit en dur.

| Jeton                   | Valeur                    | Usage                        |
| ----------------------- | ------------------------- | ---------------------------- |
| `--d-ui-radius-control` | 8 px (tenant)             | Bouton, champ, liste         |
| `--d-ui-radius-xs`      | contrôle × 0,5 (4 px)     | Case à cocher                |
| `--d-ui-radius-inner`   | contrôle × 0,75 (6 px)    | Élément de menu, infobulle   |
| `--d-ui-radius-card`    | contrôle × 1,5 (12 px)    | Carte, menu, toast, alerte   |
| `--d-ui-radius-panel`   | contrôle × 2 (16 px)      | Modal, tiroir                |
| `--d-ui-radius-md`      | alias de `radius-control` | Compat historique (6 → 8 px) |

Utilitaires Tailwind : `rounded-control|xs|inner|card|panel`. Rôles du type `CornerRadius` (`lib/cornerRadius.ts`) : `control`, `card`, `panel`, à préférer aux tailles brutes pour suivre le tenant.

### Ombres et surfaces flottantes

| Jeton                         | Clair                 | Sombre             |
| ----------------------------- | --------------------- | ------------------ |
| `--d-ui-shadow-xs`            | ombre légère          | `none`             |
| `--d-ui-shadow-sm`            | carte                 | `none`             |
| `--d-ui-shadow-md`            | menu, liste, toast    | ombre portée       |
| `--d-ui-shadow-lg`            | modal, tiroir         | ombre portée       |
| `--d-ui-color-surface-raised` | `#ffffff`             | `#1f1f23`          |
| `--d-ui-overlay`              | `rgb(24 24 27 / .40)` | `rgb(0 0 0 / .60)` |

En sombre, pas d'ombre de carte (`shadow-xs`/`sm` à `none`) : le relief vient de `surface-raised`, plus claire que `bg`. Menus, toasts et modals sont posés sur `surface-raised`.

### Aplats teintés et focus

- `--d-ui-color-brand-subtle` : couleur principale à 10 % sur `bg` (`color-mix`), dérivée du tenant. Bouton `soft`, puce choisie, avatar, état vide.
- Badges et alertes : aplat de l'état à 8–9 % sur `bg`, texte dans la couleur de l'état, sans contour.
- `--d-ui-shadow-focus` : halo adouci, un seul anneau de 3 px à 22 % dérivé de `--d-ui-color-focus` (le second halo flou disparaît).

## Contraste (vérifié par `tokens.contrast.test.ts`)

| Paire                                            | Clair    | Sombre   | Cible                                   |
| ------------------------------------------------ | -------- | -------- | --------------------------------------- |
| Texte `fg` / `bg`                                | 14,6:1   | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| Texte `fg` / `canvas`, `surface-header`          | ≥ 4,5:1  | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| Secondaire `fg-muted` / `surface-muted`          | 4,80:1   | ≈ 5,8:1  | ≥ 4,5:1 (1.4.3)                         |
| Secondaire `fg-muted` / en-tête `surface-header` | 4,88:1   | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| Inverse `on-brand` / `brand`                     | ≥ 4,5:1  | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| Lien `link` / `bg`                               | ≥ 4,5:1  | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| Contrôle `line-control` / fonds                  | ≥ 3,11:1 | ≥ 3,08:1 | ≥ 3:1 (1.4.11)                          |
| `border` / fonds                                 | 4,76:1   | 5,81:1   | ≥ 3:1 (1.4.11)                          |
| Focus `focus` / fonds                            | ≥ 3:1    | ≥ 3:1    | ≥ 3:1 (1.4.11)                          |
| Erreur `danger` / `bg`                           | ≥ 4,5:1  | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| Disabled `fg-disabled` / `bg`                    | —        | —        | texte disabled : peut rester sous 4,5:1 |
| Badge : état / aplat 8 %                         | ≥ 4,5:1  | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| Lien `link` / `brand-subtle` (3 tenants)         | ≥ 4,5:1  | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| `fg`, `fg-muted` / `surface-raised`              | ≥ 4,5:1  | ≥ 4,5:1  | ≥ 4,5:1 (1.4.3)                         |
| Focus `focus` / `bg`, `canvas` (3 tenants)       | ≥ 3:1    | ≥ 3:1    | ≥ 3:1 (1.4.11)                          |

« fonds » = `bg`, `canvas` et `surface-muted`. `line` et `line-subtle` ne sont pas soumis à 1.4.11. Les aplats teintés (badges, `brand-subtle`) et le focus sont vérifiés sur **trois thèmes de tenant** (Dudalo, tenant très clair, tenant très foncé).

White-label : passer `tokens` à `ThemeProvider` (`brand`, `brandHover`, `onBrand`, `focus`, `radiusControl`). `radiusControl` surcharge l'arrondi de contrôle du tenant ; tous les autres rayons en dérivent.
