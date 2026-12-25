import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import dts from 'vite-plugin-dts';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const rootDir = dirname(fileURLToPath(import.meta.url));
const isStorybook = Boolean(process.env.STORYBOOK);

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Émet les jetons seuls (export `./tokens.css`) en build ET en watch :
    // `vite build` vide `dist/`, un `cp` dans le script `build` ne couvrait
    // donc pas `vite build --watch` (script `dev`).
    {
      name: 'd-ui-tokens-css',
      apply: 'build',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'tokens.css',
          source: readFileSync(resolve(rootDir, 'src/styles/tokens.css'), 'utf8'),
        });
      },
    },
    ...(isStorybook
      ? []
      : [
          dts({
            include: ['src'],
            exclude: [
              'src/**/*.test.ts',
              'src/**/*.test.tsx',
              'src/**/*.stories.tsx',
              'src/**/*.mdx',
              'src/test/**',
            ],
            entryRoot: 'src',
          }),
        ]),
  ],
  build: isStorybook
    ? undefined
    : {
        lib: {
          entry: {
            index: resolve(rootDir, 'src/index.ts'),
          },
          formats: ['es'],
          fileName: () => 'index.js',
          cssFileName: 'd-ui',
        },
        rollupOptions: {
          external: [
            'react',
            'react-dom',
            'react/jsx-runtime',
            '@floating-ui/react',
            '@dnd-kit/core',
            '@dnd-kit/modifiers',
            '@dnd-kit/sortable',
            '@dnd-kit/utilities',
          ],
        },
        sourcemap: true,
        emptyOutDir: true,
      },
});
