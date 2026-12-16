---
"@dudaloglobal/d-ui": minor
---

Refonte v2 des bordures et des textes (DS2).

- Nouveaux jetons : `line` (contour de surface), `line-subtle` (séparateurs), `line-control` / `line-control-hover` (frontière de contrôle au repos et au survol, ≥ 3:1), `canvas` (fond de page) et `surface-header` (en-tête de tableau en aplat), en clair et en sombre.
- Textes allégés : `fg` et `fg-muted` en gris neutres (AA tenu), titres de `Heading` en graisse moyenne (500) par défaut.
- `border` (clair `#64748b`, sombre `#94a3b8`) est désormais réservé aux cases à cocher, boutons radio et interrupteurs. Les autres contours passent sur `line` / `line-control` ; `border-subtle` devient un alias de `line-subtle`. Aucun nom de jeton supprimé ni renommé.
- En-tête de tableau en aplat `surface-header`, sans ligne foncée dessous. `surface-hover`, `fg-disabled` et `field` alignés sur les gris neutres.
- Le garde-fou `tokens.contrast.test.ts` couvre `line-control`, et `fg` / `fg-muted` sur `canvas` et `surface-header`.

Changement visuel uniquement : les noms de jetons publics et l'API des composants ne changent pas. Les applications adoptent le nouveau rendu en montant de version, écran par écran.
