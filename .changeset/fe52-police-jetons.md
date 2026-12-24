---
"@dudaloglobal/d-ui": minor
---

Jeton de police monospace et export des jetons seuls (FE52).

- Nouveau jeton `--d-ui-font-mono` (`ui-monospace, SFMono-Regular, Menlo, monospace`), la pile déjà utilisée par dudalo-admin, définie une seule fois comme `--d-ui-font-sans`.
- Nouvel export `./tokens.css` : les jetons seuls, sans la feuille de composants. Les apps qui veulent seulement la police et les couleurs (dudalo-web, lms-web) importent `@dudaloglobal/d-ui/tokens.css`.

Aucun jeton existant renommé ou supprimé, aucun changement de rendu de d-ui.
