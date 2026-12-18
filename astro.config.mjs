// @ts-check

import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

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
  // The files come from the Fontsource packages, so the build fetches nothing and Renovate keeps
  // them current. With font-display "optional", a font that misses the first paint is never swapped
  // in later, so text doesn't change face mid-read; the preload in the layout gets it there in time
  // on most visits, and the metric-matched fallback keeps the layout the same when it doesn't.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-atkinson',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2'
            ],
            weight: '200 800',
            style: 'normal',
            display: 'optional'
          }
        ]
      }
    },
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Mono',
      cssVariable: '--font-atkinson-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/atkinson-hyperlegible-mono/files/atkinson-hyperlegible-mono-latin-wght-normal.woff2'
            ],
            weight: '200 800',
            style: 'normal',
            display: 'optional'
          }
        ]
      }
    }
  ],
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()]
  }
})
