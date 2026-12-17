export const locales = ['en', 'pt-br'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale = 'en' satisfies Locale

// Route segments are lowercase; the lang and hreflang attributes take BCP 47 tags.
export const languageTags: Record<Locale, string> = {
  en: 'en',
  'pt-br': 'pt-BR'
}

/** Each language's name and "home page", written in that language. */
export const languageLabels: Record<Locale, { name: string; homePage: string }> = {
  en: { name: 'English', homePage: 'home page' },
  'pt-br': { name: 'Português brasileiro', homePage: 'página inicial' }
}

const normalize = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

/** The path without its locale prefix: '/pt-br/elements/link/' -> '/elements/link'. */
export const stripLocale = (pathname: string) => {
  const path = normalize(pathname)
  for (const locale of locales) {
    if (locale === defaultLocale) continue
    if (path === `/${locale}`) return '/'
    if (path.startsWith(`/${locale}/`)) return path.slice(locale.length + 1)
  }
  return path
}

/**
 * A path in a locale: ('/elements/link', 'pt-br') -> '/pt-br/elements/link/'.
 * Ends in a slash, because Netlify redirects '/pt-br' to '/pt-br/'.
 */
export const localizePath = (pathname: string, locale: Locale) => {
  const path = stripLocale(pathname)
  const localized =
    locale === defaultLocale ? path : normalize(`/${locale}${path === '/' ? '' : path}`)
  return localized === '/' ? '/' : `${localized}/`
}

/**
 * The header's language menu: the current page in each language. A page not yet translated
 * links to that language's home page instead of a 404, and says so.
 */
export const languageLinks = (pathname: string, availableIn: Locale[], currentLocale: Locale) =>
  locales.map((locale) => {
    const translated = availableIn.includes(locale)
    return {
      locale,
      tag: languageTags[locale],
      name: languageLabels[locale].name,
      note: translated ? undefined : languageLabels[locale].homePage,
      href: localizePath(translated ? pathname : '/', locale),
      isCurrent: locale === currentLocale
    }
  })
