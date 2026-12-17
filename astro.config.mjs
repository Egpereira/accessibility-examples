// @ts-check

import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://accessibility-examples.netlify.app',
  // Astro 7 defaults to JSX whitespace rules, which drop the space between inline
  // elements on separate lines (and so merge words for screen readers too).
  compressHTML: true,
  // The first paint then doesn't wait on a second request: about 0.2 s sooner on
  // Lighthouse's simulated mobile network.
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt-br']
  },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()]
  }
})
