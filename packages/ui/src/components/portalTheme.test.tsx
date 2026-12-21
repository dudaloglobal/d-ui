import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ThemeProvider } from '../theme/ThemeProvider';
import { Dialog } from './Dialog/Dialog';
import { DialogTitle } from './Dialog/DialogParts';

/**
 * Un portail est monté sur `document.body`, hors du wrapper `ThemeProvider` qui
 * porte les surcharges du tenant en style inline. `usePortalTheme` reporte ces
 * variables `--d-ui-*` sur la racine du portail, pour qu'il garde la marque et
 * l'arrondi du tenant (les rayons dérivés s'y recalculent). Garde-fou contre la
 * régression où modals, menus et infobulles repeignaient le thème de base.
 */
describe('portail — report des variables du tenant', () => {
  it("reporte l'arrondi du tenant (radiusControl) sur la racine du portail", () => {
    render(
      <ThemeProvider tokens={{ radiusControl: '4px' }}>
        <Dialog open onOpenChange={() => undefined}>
          <DialogTitle>Titre</DialogTitle>
        </Dialog>
      </ThemeProvider>,
    );

    // La racine du portail porte `d-ui-overlay` et le thème.
    const overlay = document.querySelector<HTMLElement>('.d-ui-overlay');
    expect(overlay).not.toBeNull();
    expect(overlay?.style.getPropertyValue('--d-ui-radius-control')).toBe('4px');
    // Le dialogue est bien rendu dans ce portail.
    expect(screen.getByText('Titre')).toBeInTheDocument();
  });
});
