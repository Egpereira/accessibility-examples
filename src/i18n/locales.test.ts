import { describe, expect, test } from 'vitest'
import { languageLinks, localizePath, stripLocale } from './locales'

describe('stripLocale', () => {
  test.each([
    ['/pt-br/elements/link/', '/elements/link'],
    ['/pt-br/', '/'],
    ['/pt-br', '/'],
    ['/elements/link/', '/elements/link'],
    ['/', '/']
  ])('%s -> %s', (pathname, expected) => {
    expect(stripLocale(pathname)).toBe(expected)
  })

  test('leaves a path that only starts like a locale alone', () => {
    expect(stripLocale('/pt-brazil/')).toBe('/pt-brazil')
  })
})

describe('localizePath', () => {
  test.each([
    ['/elements/link', 'pt-br', '/pt-br/elements/link/'],
    ['/pt-br/elements/link/', 'en', '/elements/link/'],
    ['/pt-br/elements/link/', 'pt-br', '/pt-br/elements/link/'],
    ['/', 'pt-br', '/pt-br/'],
    ['/pt-br/', 'en', '/']
  ] as const)('(%s, %s) -> %s', (pathname, locale, expected) => {
    expect(localizePath(pathname, locale)).toBe(expected)
  })
})

describe('languageLinks', () => {
  test('links to the same page in each language it exists in', () => {
    const links = languageLinks('/pt-br/elements/link/', ['en', 'pt-br'], 'pt-br')

    expect(links).toEqual([
      {
        locale: 'en',
        tag: 'en',
        name: 'English',
        note: undefined,
        href: '/elements/link/',
        isCurrent: false
      },
      {
        locale: 'pt-br',
        tag: 'pt-BR',
        name: 'Português brasileiro',
        note: undefined,
        href: '/pt-br/elements/link/',
        isCurrent: true
      }
    ])
  })

  test('falls back to the home page of a language the page is not in, and says so', () => {
    const [, portuguese] = languageLinks('/elements/link/', ['en'], 'en')

    expect(portuguese).toMatchObject({ href: '/pt-br/', note: 'página inicial' })
  })
})
