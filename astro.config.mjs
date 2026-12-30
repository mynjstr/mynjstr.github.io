import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mynjstr.github.io',
  outDir: './docs',
  output: 'static',
  trailingSlash: 'always',
});
