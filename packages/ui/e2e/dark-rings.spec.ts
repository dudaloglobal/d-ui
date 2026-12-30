import { test, expect, type Page } from '@playwright/test';

/*
 * DS4 — en thème sombre, l'anneau de contour et le focus clavier ne doivent pas
 * disparaitre. Le contour des champs et l'anneau de focus sont des `box-shadow`
 * composés (Tailwind 4 : `ring-*` + `--tw-shadow`). Les jetons `shadow-xs` et
 * `shadow-sm` sombres y entrent ; quand ils valaient `none`, ce `none` rendait
 * toute la declaration invalide et l'anneau tombait a `none` avec l'ombre.
 *
 * Ces tests lisent le `box-shadow` calcule en sombre : ils echouent sur `main`
 * (jetons a `none`) et passent une fois les jetons passes a `0 0 #0000`. Un test
 * Vitest/jsdom ne calcule pas le `box-shadow` compose : il faut un vrai
 * navigateur, d'ou Playwright sur le Storybook statique.
 */

function darkStory(id: string): string {
  return `/iframe.html?id=${id}&globals=theme:dark`;
}

async function keyboardFocusFirst(page: Page): Promise<void> {
  // Le focus clavier (Tab), pas la souris, declenche `:focus-visible`.
  await page.keyboard.press('Tab');
}

test('sombre : le TextInput au repos garde son contour', async ({ page }) => {
  await page.goto(darkStory('components-textinput--default'));
  const input = page.getByRole('textbox');
  await expect(input).toBeVisible();
  const shadow = await input.evaluate((el) => {
    const frame = el.closest('.rounded-control');
    if (!frame) throw new Error('cadre du champ introuvable');
    return getComputedStyle(frame).boxShadow;
  });
  expect(shadow).not.toBe('none');
  expect(shadow).toContain('inset');
});

test('sombre : le TextInput valide garde son contour', async ({ page }) => {
  await page.goto(darkStory('components-textinput--valid'));
  const input = page.getByRole('textbox');
  await expect(input).toBeVisible();
  const shadow = await input.evaluate((el) => {
    const frame = el.closest('.rounded-control');
    if (!frame) throw new Error('cadre du champ introuvable');
    return getComputedStyle(frame).boxShadow;
  });
  expect(shadow).not.toBe('none');
  expect(shadow).toContain('inset');
});

test('sombre : le focus clavier du Button primary reste visible', async ({ page }) => {
  await page.goto(darkStory('components-button--primary'));
  const button = page.getByRole('button');
  await expect(button).toBeVisible();
  await keyboardFocusFirst(page);
  await expect(button).toBeFocused();
  const shadow = await button.evaluate((el) => getComputedStyle(el).boxShadow);
  expect(shadow).not.toBe('none');
});

test('sombre : le focus clavier du Button secondary reste visible', async ({ page }) => {
  // `secondary` passe par le meme jeton `shadow-xs` que `primary` ; on couvre
  // la variante a part (critere 5 de DS4 : toutes les variantes de Button).
  await page.goto(darkStory('components-button--medium-emphasis'));
  const button = page.getByRole('button').first();
  await expect(button).toBeVisible();
  await keyboardFocusFirst(page);
  await expect(button).toBeFocused();
  const shadow = await button.evaluate((el) => getComputedStyle(el).boxShadow);
  expect(shadow).not.toBe('none');
});

test('sombre : le focus clavier de la Card cliquable reste visible', async ({ page }) => {
  await page.goto(darkStory('components-card--as-button'));
  const card = page.getByRole('button');
  await expect(card).toBeVisible();
  await keyboardFocusFirst(page);
  await expect(card).toBeFocused();
  const shadow = await card.evaluate((el) => getComputedStyle(el).boxShadow);
  expect(shadow).not.toBe('none');
});
