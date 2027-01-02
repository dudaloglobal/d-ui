import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';
import { productLauncherArgTypes } from '../../../.storybook/arg-types';
import { docsCopy, docsString } from '../../../.storybook/docs-copy';
import { productLauncherCopy } from '../../../.storybook/docs-locale';
import * as stories from './ProductLauncher.stories';
import type { ProductLauncherProps } from './ProductLauncher';

type StoryName = Exclude<keyof typeof stories, 'default'>;

/**
 * « Show code » doit montrer ce que le canvas rend : les mêmes propriétés, le
 * même pied, la même ouverture — et chaque propriété qu'un paragraphe de la
 * doc nomme est bien passée par la story qu'il introduit.
 */
const fr = productLauncherCopy('fr');
const storyNames = Object.keys(stories).filter(
  (name) => name !== 'default',
) as StoryName[];

function argsOf(name: StoryName): ProductLauncherProps {
  return stories[name].args as ProductLauncherProps;
}

function renderStory(name: StoryName): ReactElement {
  const story = stories[name];
  // Une story sans `render` propre suit celui du `meta`.
  const renderFn = (story.render ?? stories.default.render) as (
    args: unknown,
    context: unknown,
  ) => ReactElement;
  return renderFn(story.args, { globals: { locale: 'fr' } });
}

function sourceOf(name: StoryName): string {
  const parameters = stories[name].parameters as { docs: { source: { code: string } } };
  return parameters.docs.source.code;
}

const count = (text: string, needle: string) => text.split(needle).length - 1;

describe('ProductLauncher « Show code »', () => {
  it('shows one launcher per story, with the import the package really has', () => {
    for (const name of storyNames) {
      const code = sourceOf(name);
      expect(count(code, '<ProductLauncher '), name).toBe(1);
      expect(code, name).toContain("from '@dudaloglobal/d-ui'");
    }
  });

  it('names every flag and callback the story passes, and only those', () => {
    const flags = ['loading', 'error', 'establishmentClosed', 'paymentPending'] as const;
    for (const name of storyNames) {
      if (name === 'Controlled') continue;
      const args = argsOf(name);
      const code = sourceOf(name);
      for (const flag of flags) {
        expect(code.includes(` ${flag} `), `${name}: ${flag}`).toBe(Boolean(args[flag]));
      }
      expect(code.includes('audience="'), `${name}: audience`).toBe(
        Boolean(args.audience),
      );
      if (args.audience) expect(code).toContain(`audience="${args.audience}"`);
      expect(code.includes('onSelectProduct='), `${name}: onSelectProduct`).toBe(
        Boolean(args.onSelectProduct),
      );
      expect(code.includes('onRetry='), `${name}: onRetry`).toBe(Boolean(args.onRetry));
      expect(code.includes('placement='), `${name}: placement`).toBe(
        Boolean(args.placement),
      );
    }
  });

  it('writes the footer exactly when the canvas renders one for the administrator', () => {
    for (const name of storyNames) {
      if (name === 'Controlled') continue;
      const admin = argsOf(name).audience === 'admin';
      const code = sourceOf(name);
      expect(code.includes('footer={footer}'), `${name}: footer prop`).toBe(admin);
      expect(code.includes(fr.manage), `${name}: footer content`).toBe(admin);
    }
  });

  it('opens the panel exactly when the snippet says defaultOpen', () => {
    for (const name of storyNames) {
      if (name === 'Controlled') continue;
      const { unmount } = render(renderStory(name));
      const open = screen.queryByRole('dialog') !== null;
      expect(sourceOf(name).includes(' defaultOpen '), `${name}: defaultOpen`).toBe(open);
      unmount();
    }
  });

  it('the footer of a loaded administrator canvas is in the panel, and not while loading', () => {
    const view = render(renderStory('WithFooter'));
    expect(screen.getByRole('link', { name: fr.manage })).toBeInTheDocument();
    view.unmount();
    render(renderStory('LoadingWithFooter'));
    expect(screen.queryByRole('link', { name: fr.manage })).not.toBeInTheDocument();
  });

  it('Controlled opens from the host button, and the snippet writes the same handler and label', async () => {
    const user = userEvent.setup();
    render(renderStory('Controlled'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: fr.open }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: fr.open })).toBeInTheDocument();

    const code = sourceOf('Controlled');
    expect(code).toContain('onClick={() => setOpen(true)}');
    expect(code).toContain('const [open, setOpen] = useState(false);');
    expect(code).toContain(fr.open);
    expect(code).toContain('open={open} onOpenChange={setOpen}');
  });

  it('PartialLabels passes the same partial labels the snippet writes', () => {
    const labels = argsOf('PartialLabels').labels;
    const code = sourceOf('PartialLabels');
    expect(labels).toBeDefined();
    expect(code).toContain(`trigger: '${labels?.trigger}'`);
    expect(code).toContain(`search: '${labels?.search}'`);
  });

  it('every prop a section paragraph names is used by the snippet of its canvas', () => {
    const mdx = readFileSync(
      join(process.cwd(), 'src/components/ProductLauncher/ProductLauncher.mdx'),
      'utf8',
    );
    const sections = [
      ...mdx.matchAll(
        /<P k="(productLauncher\.\w+)" \/>\s*((?:<Canvas of=\{ProductLauncherStories\.\w+\} \/>\s*)+)/g,
      ),
    ];
    expect(sections.length).toBeGreaterThan(6);
    const props = new Set(Object.keys(productLauncherArgTypes));
    for (const [, key, canvases] of sections) {
      if (!key || !canvases) continue;
      const names = [...canvases.matchAll(/ProductLauncherStories\.(\w+)/g)].map(
        (match) => match[1] as StoryName,
      );
      const code = names.map(sourceOf).join('\n');
      const text = docsString(docsCopy, key, 'fr');
      for (const [, token] of text.matchAll(/`([^`]+)`/g)) {
        const prop = token?.match(/^[A-Za-z]+/)?.[0];
        if (!prop || !props.has(prop)) continue;
        expect(
          code,
          `${key} names \`${token}\`, but none of its snippets uses it`,
        ).toContain(prop);
      }
    }
  });

  it('every public prop appears in the Properties table', () => {
    const mdx = readFileSync(
      join(process.cwd(), 'src/components/ProductLauncher/ProductLauncher.mdx'),
      'utf8',
    );
    for (const prop of Object.keys(productLauncherArgTypes)) {
      expect(mdx, `ArgTypes include misses ${prop}`).toContain(`'${prop}'`);
    }
  });
});
