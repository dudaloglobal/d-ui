import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ProductLauncher as ProductLauncherFromEntry } from '../../index';
import { ProductLauncher, type ProductLauncherProps } from './ProductLauncher';
import {
  classifyProduct,
  colorForKey,
  matchesSearch,
  monogram,
  type ProductLauncherProduct,
} from './productLauncherProducts';

const lms: ProductLauncherProduct = {
  key: 'lms',
  name: 'Dudalo LMS',
  summary: 'Cours et suivi pédagogique',
  status: 'active',
  included: true,
  href: '/lms',
};
const compass: ProductLauncherProduct = {
  key: 'compass',
  name: 'Boussole',
  summary: 'Un outil de plus pour votre équipe.',
  status: 'not_declared',
  included: false,
};

function open(props: Partial<ProductLauncherProps> = {}) {
  const view = render(
    <ProductLauncher products={[lms, compass]} defaultOpen {...props} />,
  );
  return {
    ...view,
    panel: () => screen.getByRole('dialog', { name: 'Dudalo products' }),
  };
}

describe('ProductLauncher', () => {
  it('is exported from the package entrypoint', () => {
    expect(ProductLauncherFromEntry).toBe(ProductLauncher);
  });

  it('opens from a named button and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<ProductLauncher products={[lms]} />);
    const trigger = screen.getByRole('button', { name: 'Dudalo products' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await user.click(trigger);
    expect(await screen.findByRole('dialog', { name: 'Dudalo products' })).toBeVisible();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows a product it has never heard of, with name, summary search and a default icon', async () => {
    const user = userEvent.setup();
    open({
      products: [
        {
          key: 'quantum-x',
          name: 'Étoile Quantique',
          summary: 'Inconnu du code',
          status: 'active',
          included: true,
          href: '/x',
        },
      ],
    });
    const link = screen.getByRole('link', { name: /Étoile Quantique/ });
    expect(link).toHaveAttribute('href', '/x');
    expect(link.querySelector('[data-d-ui-product-icon]')).toHaveTextContent('Q');
    await user.type(
      screen.getByRole('searchbox', { name: 'Search a Dudalo product' }),
      'inconnu',
    );
    expect(screen.getByRole('link', { name: /Étoile Quantique/ })).toBeVisible();
    await user.clear(screen.getByRole('searchbox'));
    await user.type(screen.getByRole('searchbox'), 'zzz');
    expect(screen.getByRole('status')).toHaveTextContent('No product found.');
  });

  describe('display matrix', () => {
    const cases: Array<
      [string, Partial<ProductLauncherProduct>, 'admin' | 'member', string]
    > = [
      ['pending, admin', { status: 'pending' }, 'admin', 'Being set up'],
      ['provisioning, member', { status: 'provisioning' }, 'member', 'Being set up'],
      [
        'awaiting commission, admin',
        { status: 'awaiting_commission' },
        'admin',
        'Being set up',
      ],
      [
        'failed, admin',
        { status: 'failed' },
        'admin',
        'To check, contact the Dudalo team',
      ],
      [
        'failed, member',
        { status: 'failed' },
        'member',
        'Unavailable, ask your administrator',
      ],
      ['suspended, admin', { status: 'suspended' }, 'admin', 'Suspended'],
      ['closed, admin', { status: 'closed' }, 'admin', 'Closed'],
      [
        'closed, member',
        { status: 'closed' },
        'member',
        'Unavailable, ask your administrator',
      ],
    ];

    it.each(cases)(
      '%s: greyed with its reason, never a button or a link',
      (_, patch, audience, caption) => {
        open({ products: [{ ...lms, ...patch }], audience });
        expect(screen.getByText(caption)).toBeVisible();
        expect(
          screen.queryByRole('link', { name: /Dudalo LMS/ }),
        ).not.toBeInTheDocument();
        expect(
          within(screen.getByRole('dialog')).queryByRole('button', {
            name: /Dudalo LMS/,
          }),
        ).not.toBeInTheDocument();
      },
    );

    it('active: open as a link', () => {
      open({ products: [lms] });
      expect(screen.getByRole('link', { name: /Dudalo LMS/ })).toHaveAttribute(
        'href',
        '/lms',
      );
    });

    it('active without href: a button that reports the product', async () => {
      const onSelect = vi.fn();
      open({ products: [{ ...lms, href: undefined }], onSelectProduct: onSelect });
      await userEvent.click(screen.getByRole('button', { name: /Dudalo LMS/ }));
      expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ key: 'lms' }));
    });

    it('open without href nor handler: plain text, no dead button', () => {
      open({ products: [{ ...lms, href: undefined }] });
      expect(screen.getByText('Dudalo LMS')).toBeVisible();
      expect(
        screen.queryByRole('button', { name: /Dudalo LMS/ }),
      ).not.toBeInTheDocument();
    });

    it('not declared but included (offer without composition): never open, under "Add"', () => {
      open({
        products: [{ ...lms, status: 'not_declared', included: true }],
        audience: 'admin',
      });
      expect(screen.queryByRole('link', { name: /Dudalo LMS/ })).not.toBeInTheDocument();
      const section = screen.getByRole('region', { name: 'Add to your institution' });
      expect(within(section).getByText('Dudalo LMS')).toBeVisible();
    });

    it('not declared but included, member: greyed under "Not included", no link', () => {
      open({
        products: [{ ...lms, status: 'not_declared', included: true }],
        audience: 'member',
      });
      const section = screen.getByRole('region', {
        name: 'Not included in your institution',
      });
      expect(within(section).getByText('Dudalo LMS')).toBeVisible();
      expect(screen.queryByRole('link', { name: /Dudalo LMS/ })).not.toBeInTheDocument();
    });

    it('not managed: never shown, not even as greyed', () => {
      open({ products: [lms, { ...compass, status: 'not_managed' }] });
      expect(screen.queryByText('Boussole')).not.toBeInTheDocument();
    });

    it('not subscribed, admin: under "Add", with no button', () => {
      open({ audience: 'admin' });
      const section = screen.getByRole('region', { name: 'Add to your institution' });
      expect(
        within(section).getByRole('heading', {
          level: 2,
          name: 'Add to your institution',
        }),
      ).toBeVisible();
      expect(within(section).getByText('Boussole')).toBeVisible();
      expect(within(section).queryByRole('button')).not.toBeInTheDocument();
      expect(within(section).queryByRole('link')).not.toBeInTheDocument();
    });

    it('not subscribed, member: greyed, with a pointer to the administrator', () => {
      open({ audience: 'member' });
      const section = screen.getByRole('region', {
        name: 'Not included in your institution',
      });
      expect(within(section).getByText('Boussole')).toBeVisible();
      expect(
        screen.getByText('To add a product, contact your administrator.'),
      ).toBeVisible();
    });

    it('closed institution: everything greyed and inert', () => {
      open({ establishmentClosed: true, audience: 'admin' });
      expect(screen.getAllByText('Institution closed')).toHaveLength(2);
      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
  });

  describe('payment', () => {
    it('is shown to the administrator only', () => {
      const { unmount } = open({ audience: 'admin', paymentPending: true });
      expect(screen.getByText('A payment is awaited.')).toBeVisible();
      unmount();
      open({ audience: 'member', paymentPending: true });
      expect(screen.queryByText('A payment is awaited.')).not.toBeInTheDocument();
    });

    it('never offers a way to pay', () => {
      open({ audience: 'admin', paymentPending: true });
      expect(screen.queryByRole('button', { name: /pay/i })).not.toBeInTheDocument();
    });
  });

  describe('failures', () => {
    it('loading: same shape as the final state, announced once, nothing technical', () => {
      open({ loading: true });
      const busy = screen.getByRole('status');
      expect(busy).toHaveTextContent('Loading products');
      // Les squelettes sont hors de l'arbre accessible : pas de liste vide lue.
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
      expect(screen.getByRole('dialog').querySelectorAll('li')).toHaveLength(5);
      expect(screen.queryByRole('searchbox')).not.toBeInTheDocument();
    });

    it('error: a plain message and a retry, never a blank widget', async () => {
      const onRetry = vi.fn();
      open({ error: true, products: [], onRetry });
      expect(screen.getByRole('alert')).toHaveTextContent(
        'The products could not be loaded.',
      );
      await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
      expect(onRetry).toHaveBeenCalledOnce();
    });

    it('error without retry: no retry button', () => {
      open({ error: true, products: [] });
      expect(screen.queryByRole('button', { name: 'Try again' })).not.toBeInTheDocument();
    });

    it('empty list: a message, not a blank panel', () => {
      open({ products: [] });
      expect(screen.getByText('No product to show.')).toBeVisible();
    });
  });

  describe('more products', () => {
    const many = Array.from({ length: 6 }, (_, index) => ({
      ...lms,
      key: `p${index}`,
      name: `Produit ${index}`,
      href: `/p${index}`,
    }));

    it('shows four products and a fifth tile that reveals the others', async () => {
      const user = userEvent.setup();
      open({ products: many });
      expect(screen.getAllByRole('link')).toHaveLength(4);
      const more = screen.getByRole('button', { name: 'More products' });
      expect(more).toHaveAttribute('aria-expanded', 'false');
      await user.click(more);
      expect(screen.getAllByRole('link')).toHaveLength(6);
      expect(screen.getByRole('button', { name: 'Fewer products' })).toHaveAttribute(
        'aria-expanded',
        'true',
      );
    });

    it('search covers every product, even hidden behind the fifth tile', async () => {
      open({ products: many });
      await userEvent.type(screen.getByRole('searchbox'), 'Produit 5');
      expect(screen.getByRole('link', { name: /Produit 5/ })).toBeVisible();
      expect(
        screen.queryByRole('button', { name: 'More products' }),
      ).not.toBeInTheDocument();
    });

    it('no fifth tile with four products or fewer', () => {
      open({ products: many.slice(0, 4) });
      expect(
        screen.queryByRole('button', { name: 'More products' }),
      ).not.toBeInTheDocument();
    });
  });

  it('uses the labels it is given, and falls back to English for the rest', () => {
    open({
      labels: { trigger: 'Produits Dudalo', reasonAdmin: { suspended: 'Suspendu' } },
      products: [{ ...lms, status: 'suspended' }],
      audience: 'admin',
    });
    expect(screen.getByRole('dialog', { name: 'Produits Dudalo' })).toBeVisible();
    expect(screen.getByText('Suspendu')).toBeVisible();
    expect(
      screen.getByRole('searchbox', { name: 'Search a Dudalo product' }),
    ).toBeVisible();
  });

  it('an unknown status reads "Unavailable", never "Closed"', () => {
    open({ products: [{ ...lms, status: 'whatever' }], audience: 'admin' });
    expect(screen.getByText('Unavailable, contact the Dudalo team')).toBeVisible();
    expect(screen.queryByText('Closed')).not.toBeInTheDocument();
  });

  it('starts from scratch each time the panel opens: empty search, all products', async () => {
    const many = Array.from({ length: 6 }, (_, index) => ({
      ...lms,
      key: `p${index}`,
      name: `Produit ${index}`,
      href: `/p${index}`,
    }));
    render(<ProductLauncher products={many} />);
    const trigger = screen.getByRole('button', { name: 'Dudalo products' });

    await userEvent.click(trigger);
    await userEvent.type(screen.getByRole('searchbox'), 'zzz');
    expect(screen.getByText('No product found.')).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await userEvent.click(trigger);
    expect(screen.getByRole('searchbox')).toHaveValue('');
    expect(screen.queryByText('No product found.')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Produit 0/ })).toBeVisible();
  });

  it('folds "More products" back when the panel closes', async () => {
    const many = Array.from({ length: 6 }, (_, index) => ({
      ...lms,
      key: `p${index}`,
      name: `Produit ${index}`,
      href: `/p${index}`,
    }));
    render(<ProductLauncher products={many} />);
    const trigger = screen.getByRole('button', { name: 'Dudalo products' });

    await userEvent.click(trigger);
    await userEvent.click(screen.getByRole('button', { name: 'More products' }));
    expect(screen.getByRole('link', { name: /Produit 5/ })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());

    await userEvent.click(trigger);
    expect(screen.queryByRole('link', { name: /Produit 5/ })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'More products' })).toBeVisible();
  });

  it('ignores an undefined label instead of erasing its fallback', () => {
    open({ labels: { trigger: undefined, reasonAdmin: { closed: undefined } } });
    expect(screen.getByRole('dialog', { name: 'Dudalo products' })).toBeVisible();
  });

  it('gives the summary to screen readers, since the search reads it', () => {
    open();
    expect(
      screen.getByRole('link', { name: /Cours et suivi pédagogique/ }),
    ).toBeVisible();
  });

  it('renders a footer supplied by the host, and hides it while loading', () => {
    const { rerender } = open({ footer: <span>Offre Starter</span> });
    expect(screen.getByText('Offre Starter')).toBeVisible();
    rerender(
      <ProductLauncher
        products={[lms]}
        defaultOpen
        loading
        footer={<span>Offre Starter</span>}
      />,
    );
    expect(screen.queryByText('Offre Starter')).not.toBeInTheDocument();
  });

  it('wraps a very long product name inside its column', () => {
    open({
      products: [{ ...lms, name: 'Gestion-pédagogique-et-administrative' }],
    });
    expect(screen.getByText('Gestion-pédagogique-et-administrative')).toHaveClass(
      'break-words',
    );
  });

  it('keeps its status region mounted, so a first message is announced', async () => {
    const user = userEvent.setup();
    open();
    const status = screen.getByRole('status');
    expect(status).toBeEmptyDOMElement();
    await user.type(screen.getByRole('searchbox'), 'zzz');
    expect(screen.getByRole('status')).toBe(status);
    expect(status).toHaveTextContent('No product found.');
  });

  it('puts the keyboard focus inside the panel when it opens', async () => {
    open();
    const dialog = await screen.findByRole('dialog');
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true));
  });
});

describe('productLauncherProducts', () => {
  it('treats an unknown status as unavailable, never as open', () => {
    expect(classifyProduct({ ...lms, status: 'whatever' }, false)).toMatchObject({
      section: 'unavailable',
      reason: 'unavailable',
    });
    expect(classifyProduct({ ...lms, status: 'closed' }, false)).toMatchObject({
      reason: 'closed',
    });
  });

  it('puts an active product outside the rights under "add"', () => {
    expect(classifyProduct({ ...lms, included: false }, false).section).toBe('add');
  });

  it('never opens a not declared product, included or not', () => {
    for (const included of [true, false]) {
      expect(
        classifyProduct({ ...lms, status: 'not_declared', included }, false).section,
      ).toBe('add');
    }
  });

  it('matches without accents or case, on the name and the summary', () => {
    expect(matchesSearch({ ...lms, name: 'Étudiants' }, 'etudiants')).toBe(true);
    expect(matchesSearch(lms, 'PEDAGOGIQUE')).toBe(true);
    expect(matchesSearch({ ...lms, summary: undefined }, 'pedagogique')).toBe(false);
    expect(matchesSearch(lms, '   ')).toBe(true);
  });

  it('gives a stable colour to a key, and a monogram to a name', () => {
    expect(colorForKey('compass')).toBe(colorForKey('compass'));
    expect(colorForKey('compass')).not.toBe('neutral');
    expect(monogram('  éclair')).toBe('É');
    expect(monogram('   ')).toBe('?');
  });

  it('takes the monogram from the last word, so a shared brand prefix does not repeat', () => {
    expect(monogram('Dudalo LMS')).toBe('L');
    expect(monogram('Brand Alpha')).not.toBe(monogram('Brand Beta'));
  });

  it('never tints an identity with a status colour', () => {
    const keys = Array.from({ length: 200 }, (_, index) => `produit-${index}`);
    for (const key of keys) {
      expect(['warning', 'danger', 'neutral']).not.toContain(colorForKey(key));
    }
  });
});
