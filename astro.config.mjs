import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://theaicfo.com',
  output: 'static',
  integrations: [
    tailwind(),
  ],
});
