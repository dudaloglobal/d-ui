---
"@dudaloglobal/d-ui": patch
---

Sombre : retablir le contour des champs et le focus clavier (DS4).

En theme sombre, `--d-ui-shadow-xs` et `--d-ui-shadow-sm` valaient `none`. Ces jetons entrent dans le `box-shadow` compose de Tailwind 4 (anneaux `ring-*` + ombre) ; un `none` dans cette liste rend toute la declaration invalide et efface l'anneau avec l'ombre. Disparaissaient ainsi en sombre : le contour des `TextInput` (repos, survol, focus, succes) et le focus clavier de `Button` (primary, secondary) et de `Card` cliquable.

Les deux jetons passent a `0 0 #0000` (ombre transparente, rendu identique). Aucun changement de couleur de jeton ni de design ; aucun nom de jeton touche.
