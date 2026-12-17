/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config'

// Astro's Vite config, so tests resolve the same aliases and compile .astro components.
export default getViteConfig({
  test: {
    environment: 'jsdom',
    // Playwright runs the specs in e2e/.
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./vitest.setup.ts']
  }
})
