// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

export default defineConfig({
  site: 'https://www.exoticshades.com',

  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },

  integrations: [react()],
});