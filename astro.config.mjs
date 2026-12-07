// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';
import { defaultLocale, locales } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
  integrations: [preact()],
  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
