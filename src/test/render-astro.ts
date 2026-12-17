import { loadRenderers } from 'astro:container'
import { readFile } from 'node:fs/promises'
import { getContainerRenderer } from '@astrojs/react/container-renderer'
// Astro components render on the server, so tests that use these helpers run in Node
// (`// @vitest-environment node`) and load the HTML into a jsdom window of their own.
import { defaultLocale, type Locale, locales } from '@i18n/locales'
import { experimental_AstroContainer as AstroContainer } from 'astro/container'
import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import { JSDOM, VirtualConsole } from 'jsdom'
import ts from 'typescript'
import { vi } from 'vitest'

type SSRManifest = NonNullable<Parameters<typeof AstroContainer.create>[0]>['manifest']
type Window = JSDOM['window']

/** The site's address, as in astro.config.mjs. */
export const site = 'https://accessibility-examples.netlify.app'

// The container takes no i18n config of its own: without this, Astro.currentLocale is
// undefined and every page renders in English.
const manifest = {
  site,
  i18n: {
    strategy: 'pathname-prefix-other-locales',
    defaultLocale,
    locales: [...locales],
    fallback: undefined,
    fallbackType: 'redirect',
    domainLookupTable: {},
    domains: undefined
  }
} as unknown as SSRManifest

// For the React islands, such as the star ratings.
const renderers = loadRenderers([getContainerRenderer()])

/** Renders an Astro component or page as the server would for this path. */
export const renderAstro = async (
  component: AstroComponentFactory,
  { path = '/', props = {} }: { path?: string; props?: Record<string, unknown> } = {}
) => {
  const container = await AstroContainer.create({ manifest, renderers: await renderers })
  return container.renderToString(component, { props, request: new Request(new URL(path, site)) })
}

type Options = {
  path?: string
  /** The OS color scheme `matchMedia` reports. */
  os?: 'light' | 'dark'
  /** Runs before the page's scripts, to set up storage or stubs. */
  beforeParse?: (window: Window) => void
}

/**
 * Loads rendered HTML into a jsdom window and runs its inline scripts, as a browser would.
 * `alert` is a mock, and `navigations` counts attempts to leave the page, which jsdom can't do.
 */
export const openInBrowser = (
  html: string,
  { path = '/', os = 'light', beforeParse }: Options = {}
) => {
  const navigations: unknown[] = []
  let domContentLoaded: Promise<unknown> = Promise.resolve()
  const virtualConsole = new VirtualConsole()
  virtualConsole.on('jsdomError', (error) => {
    if (error.message.startsWith('Not implemented: navigation')) navigations.push(error)
    else throw error
  })
  const { window } = new JSDOM(html, {
    url: new URL(path, site).href,
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(window) {
      domContentLoaded = new Promise((resolve) =>
        window.document.addEventListener('DOMContentLoaded', resolve, { once: true })
      )
      window.alert = vi.fn()
      // React islands stay as the server rendered them: hydrating one imports modules, which
      // jsdom can't. Their components have tests of their own.
      const define = window.customElements.define.bind(window.customElements)
      window.customElements.define = (name, ...rest) => {
        if (name !== 'astro-island') define(name, ...rest)
      }
      window.matchMedia = (query: string) =>
        ({ matches: query === `(prefers-color-scheme: ${os})` }) as MediaQueryList
      beforeParse?.(window)
    }
  })
  return { window, document: window.document, navigations, domContentLoaded }
}

/**
 * Renders a page under `src/pages/[...locale]/` in a locale, then runs its scripts: the inline
 * ones, and the bundled ones Astro would load as modules.
 */
export const loadPage = async (
  page: AstroComponentFactory,
  { locale = defaultLocale, path = '/', ...options }: Options & { locale?: Locale } = {}
) => {
  const html = await renderAstro(page, { path, props: { locale } })
  const browser = openInBrowser(html, { path, ...options })
  const { document, window } = browser
  // jsdom fires DOMContentLoaded in a task of its own. A script run before it would get it twice,
  // once from jsdom and once below, and attach its handlers twice.
  await browser.domContentLoaded

  // On the server Astro compiles a page's bundled scripts to nothing, so they are read from the
  // page's source instead.
  for (const script of document.querySelectorAll('script[type="module"][src]')) {
    const src = new URL(script.getAttribute('src') as string, 'file://')
    const index = Number(src.searchParams.get('index'))
    const source = await readFile(decodeURIComponent(src.pathname), 'utf8')
    const code = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)][index]?.[1]
    if (!code) throw new Error(`No script ${index} in ${src.pathname}`)
    window.eval(
      ts.transpileModule(code, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText
    )
  }
  // The scripts ran after jsdom's DOMContentLoaded, so the ones that wait for it get it again.
  document.dispatchEvent(new window.Event('DOMContentLoaded'))
  return browser
}
