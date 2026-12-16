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

« fonds » = `bg`, `canvas` et `surface-muted`. `line` et `line-subtle` ne sont pas soumis à 1.4.11.

White-label : passer `tokens` à `ThemeProvider` (`brand`, `brandHover`, `onBrand`, `focus`).
