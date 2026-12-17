import { describe, expect, test } from 'vitest'
import { defaultLocale, locales } from './locales'
import { ui } from './ui'

const pageModules = import.meta.glob<Record<string, Record<string, unknown>>>('./pages/**/*.ts', {
  eager: true
})

const dictionaries = [
  { name: 'ui', translations: ui as Record<string, unknown> },
  ...Object.entries(pageModules).flatMap(([file, module]) =>
    Object.values(module).map((translations) => ({ name: file, translations }))
  )
]

/** Every string in a dictionary, by its path: `examples.links`, `items.0`. */
const strings = (value: unknown, path = ''): [string, unknown][] =>
  value !== null && typeof value === 'object'
    ? Object.entries(value).flatMap(([key, child]) => strings(child, path ? `${path}.${key}` : key))
    : [[path, value]]

const otherLocales = locales.filter((locale) => locale !== defaultLocale)

describe.each(dictionaries)('$name', ({ translations }) => {
  const english = new Map(strings(translations[defaultLocale]))

  test.each(otherLocales)('%s has no empty strings', (locale) => {
    const translation = translations[locale]
    if (!translation) return

    for (const [path, value] of strings(translation)) {
      expect(value, path).toBeTypeOf('string')
      expect((value as string).trim(), path).not.toBe('')
    }
  })

  // Names and code, such as "Links" or "display: none", stay the same in every language; a
  // longer string identical to the English one was most likely copied and not translated.
  test.each(otherLocales)('%s translates every sentence', (locale) => {
    const translation = translations[locale]
    if (!translation) return

    for (const [path, value] of strings(translation)) {
      const words = String(value).split(/\s+/).length
      if (words > 3) expect(value, path).not.toBe(english.get(path))
    }
  })
})
