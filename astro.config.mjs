// @ts-check
import { defineConfig } from 'astro/config'

import icon from 'astro-icon'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://accessibility-examples.netlify.app',
  // Astro 7 defaults to JSX whitespace rules, which drop the space between inline
  // elements on separate lines (and so merge words for screen readers too).
  compressHTML: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt-br']
  },
  integrations: [icon(), react()],
  vite: {
    plugins: [tailwindcss()]
  }
})
