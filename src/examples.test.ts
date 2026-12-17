// @vitest-environment node
import { languageTags } from '@i18n/locales'
import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import { describe, expect, test } from 'vitest'
import { exampleFor, examplePages, examples, topics } from './examples'
import { loadPage } from './test/render-astro'

const pages = import.meta.glob<{ default: AstroComponentFactory }>(
  './pages/\\[...locale\\]/**/*.astro'
)
const fileFor = (path: string) =>
  [`./pages/[...locale]${path}.astro`, `./pages/[...locale]${path}/index.astro`].find(
    (file) => file in pages
  )

describe('the example list', () => {
  test('covers every page but the home page, once', () => {
    const listed = examplePages.map(({ path }) => fileFor(path))

    expect(listed).not.toContain(undefined)
    expect(new Set(listed).size).toBe(listed.length)
    expect([...listed].sort()).toEqual(
      Object.keys(pages)
        .filter((page) => page !== './pages/[...locale]/index.astro')
        .sort()
    )
  })

  test('puts every example under a topic, and leaves no topic empty', () => {
    expect(new Set(examples.map((example) => example.topic))).toEqual(new Set(topics))
  })

  test('finds the example a page belongs to', () => {
    expect(exampleFor('/recipe/cookies-2').path).toBe('/recipe')
    expect(() => exampleFor('/nowhere')).toThrow()
  })
})

describe.each(
  examplePages.flatMap((page) => page.availableIn.map((locale) => ({ ...page, locale })))
)('$path in $locale', ({ path, locale }) => {
  test('renders in that language', async () => {
    const file = fileFor(path)
    const load = file && pages[file]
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
