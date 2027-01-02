// @ts-check
import { defineConfig } from 'astro/config';

import { defaultLocale, locales } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
  image: {
    layout: 'constrained',
    // Global img rules live in global.css instead of Astro's injected styles.
    responsiveStyles: false,
  },
  i18n: {
    locales: [...locales],
    defaultLocale,
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
