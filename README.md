# Dudalo Design System (`d-ui`)

Package UI générique de Dudalo (**DudaX**). Pas de logique métier Education.

## Contrat public

Les apps consommatrices dépendent de :

1. l’API React (`Button`, `ThemeProvider`, `SkipLink`, …)
2. les variables CSS `--d-ui-*`
3. une feuille CSS, au choix (jamais les deux) :
   - `@dudaloglobal/d-ui/styles.css` : les jetons **et** les styles de composants, la classe `.d-ui-root` et la police appliquée ;
   - `@dudaloglobal/d-ui/tokens.css` : les jetons seuls (`--d-ui-*`), sans styles de composants, sans `.d-ui-root`, sans police appliquée — pour une app qui ne veut que les variables (couleurs, police, rayons…) et garde son propre style, comme dudalo-web et lms-web.

Les classes Tailwind internes ne font **pas** partie du contrat. Les valeurs du thème sombre ne s’appliquent que sous un élément portant `data-d-ui-theme="dark"`.

Usage : [docs/consume.md](./docs/consume.md). Tokens : [docs/tokens.md](./docs/tokens.md).

## Prérequis

- Node 22.12+ (`nvm use` — pin `.nvmrc` : 22.23.2)
- Bun 1.4.2 (version épinglée dans `package.json`)

```bash
bun install
bun run storybook
```

## Scripts

| Commande                  | Rôle                           |
| ------------------------- | ------------------------------ |
| `bun run lint`            | ESLint + jsx-a11y              |
| `bun run format:check`    | Prettier                       |
| `bun run typecheck`       | TypeScript                     |
| `bun run test`            | Vitest                         |
| `bun run build`           | Build lib `@dudaloglobal/d-ui` |
| `bun run storybook`       | Storybook local                |
| `bun run build-storybook` | Build Storybook (CI preview)   |

## Contribution

Voir [CONTRIBUTING.md](./CONTRIBUTING.md), [AGENTS.md](./AGENTS.md) (skills Cursor / Claude Code), [docs/component-conventions.md](./docs/component-conventions.md), [docs/accessibility.md](./docs/accessibility.md) et [SECURITY.md](./SECURITY.md).

## Roadmap

Backlog GitHub : [issues](https://github.com/dudaloglobal/design-system/issues) · projet [Design System DudaX](https://github.com/orgs/dudaloglobal/projects/2).

## Licence

Ce projet est distribué sous la licence [Apache-2.0](./LICENSE).
