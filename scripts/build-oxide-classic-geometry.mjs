import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';

const license = await readFile(new URL('../node_modules/perfect-freehand/LICENSE', import.meta.url), 'utf8');
await build({
  entryPoints: ['scripts/oxide-classic-geometry.mjs'],
  outfile: 'public/oxide-editor/classic-geometry.js',
  bundle: true,
  format: 'iife',
  minify: true,
  banner: { js: `/* perfect-freehand\n${license.replaceAll('*/', '* /')}\n*/` },
});
