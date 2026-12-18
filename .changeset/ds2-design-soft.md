---
"@dudaloglobal/d-ui": minor
---

Design soft (DS2, extension) : surfaces blanches détachées par une ombre douce, arrondis dérivés d'un seul réglage, états portés par des aplats teintés.

- Nouveaux jetons : un arrondi unique `--d-ui-radius-control` (celui du tenant) d'où dérivent `radius-xs` / `radius-inner` / `radius-card` / `radius-panel` (`radius-md` devient un alias, 6 → 8 px) ; ombres `shadow-xs` / `shadow-sm` / `shadow-md` / `shadow-lg` (aucune ombre de carte en sombre) ; `surface-raised`, `brand-subtle` (principale à 10 %) et `overlay`. Halo de focus adouci. Aucun nom de jeton supprimé ni renommé.
- Les jetons dérivés du thème (`brand-subtle`, `shadow-focus`, rayons) sont déclarés sur tout élément thémé : ils se recalculent correctement en sombre et sous une surcharge de tenant, y compris dans les portails, qui reçoivent désormais la marque et l'arrondi du tenant.
- `ThemeProvider` accepte `radiusControl` pour surcharger l'arrondi du tenant ; les rôles d'arrondi `xs`, `inner`, `control`, `card` et `panel` sont ajoutés à `CornerRadius`.
- Composants : bouton (variante `soft`, secondaire blanc sur `line`, ombre légère) ; champs blancs à contour `line-control` conservé à 3:1 ; cartes à ombre douce sans trait de séparation ; titres en graisse 500 ; badges et alertes en aplats teintés 8–9 % sans contour ; menus, popovers, listes, toasts, modals et tiroirs sur `surface-raised` ; avatars et états vides sur `brand-subtle` ; infobulle en arrondi intérieur ; squelette en pilule.
- Accessibilité : `tokens.contrast.test.ts` étendu (aplats à 8 %, `link` sur `brand-subtle`, `fg` / `fg-muted` sur `surface-raised`, focus) sur trois thèmes de tenant.

Changement visuel uniquement : les noms de jetons publics et l'API des composants restent compatibles. Les applications adoptent le nouveau rendu en montant de version, écran par écran.
