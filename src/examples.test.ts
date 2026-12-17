// @vitest-environment node
import { languageTags } from '@i18n/locales'
import { indexStrings } from '@i18n/pages/index'
import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import { describe, expect, test } from 'vitest'
import { examples } from './examples'
import { loadPage } from './test/render-astro'

const pages = import.meta.glob<{ default: AstroComponentFactory }>(
  './pages/\\[...locale\\]/**/*.astro'
)
const pageFor = (path: string) => pages[`./pages/[...locale]${path}.astro`]

describe('the example list', () => {
  test('lists every example page once', () => {
    const listed = examples.map((example) => `./pages/[...locale]${example.path}.astro`)

    expect(new Set(listed).size).toBe(listed.length)
    expect([...listed].sort()).toEqual(
      Object.keys(pages)
        .filter((page) => !page.endsWith('/index.astro'))
        .sort()
    )
  })

  test('has a home page title for every example, and no title without one', () => {
    expect(examples.map((example) => example.key).sort()).toEqual(
      Object.keys(indexStrings.en.examples).sort()
    )
  })
})

describe.each(
  examples.flatMap((example) => example.availableIn.map((locale) => ({ ...example, locale })))
)('$path in $locale', ({ path, locale }) => {
  test('renders in that language', async () => {
    const load = pageFor(path)
    if (!load) throw new Error(`No page for ${path}`)
    const prefix = locale === 'en' ? '' : `/${locale}`
    const { document } = await loadPage((await load()).default, {
      locale,
      path: `${prefix}${path}/`
    })

    expect(document.documentElement.lang).toBe(languageTags[locale])
    expect(document.title).not.toBe('')
    expect(document.body.textContent).not.toMatch(/\bundefined\b/)
  })
})
