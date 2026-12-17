import { describe, expect, test } from 'vitest'
import { availableLocales, localeStaticPaths, type Translations, translate } from './translations'

const translated: Translations<{ title: string }> = {
  en: { title: 'Links' },
  'pt-br': { title: 'Links em português' }
}
const englishOnly: Translations<{ title: string }> = { en: { title: 'Links' } }

describe('translate', () => {
  test("returns the locale's strings", () => {
    expect(translate(translated, 'pt-br').title).toBe('Links em português')
  })

  test('fails the build instead of showing another language', () => {
    expect(() => translate(englishOnly, 'pt-br')).toThrow('No pt-br strings for this page')
  })
})

describe('availableLocales', () => {
  test('lists only the locales a page has strings for', () => {
    expect(availableLocales(translated)).toEqual(['en', 'pt-br'])
    expect(availableLocales(englishOnly)).toEqual(['en'])
  })
})

describe('localeStaticPaths', () => {
  test('builds the default locale without a prefix', () => {
    expect(localeStaticPaths(translated)).toEqual([
      { params: { locale: undefined }, props: { locale: 'en' } },
      { params: { locale: 'pt-br' }, props: { locale: 'pt-br' } }
    ])
  })

  test('builds no page for a missing translation', () => {
    expect(localeStaticPaths(englishOnly)).toHaveLength(1)
  })
})
