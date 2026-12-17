export const locales = ['en', 'pt-br'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

// Route segments are lowercase; the lang and hreflang attributes take BCP 47 tags.
export const languageTags: Record<Locale, string> = {
  en: 'en',
  'pt-br': 'pt-BR'
}

const pageFiles = Object.keys(import.meta.glob('/src/pages/**/*.astro'))

// '/src/pages/pt-br/elements/link.astro' -> '/pt-br/elements/link', '/src/pages/index.astro' -> '/'
const existingRoutes = new Set(
  pageFiles.map(
    (file) =>
      file
        .replace(/^\/src\/pages/, '')
        .replace(/\.astro$/, '')
        .replace(/\/index$/, '') || '/'
  )
)

const normalize = (pathname: string) => pathname.replace(/\/+$/, '') || '/'

/** The path without its locale prefix: '/pt-br/elements/link' -> '/elements/link'. */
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
 * The path of a page in a locale, or undefined when that page doesn't exist in it.
 * Ends in a slash, because Netlify redirects '/pt-br' to '/pt-br/'.
 */
export const localizedPath = (pathname: string, locale: Locale) => {
  const path = stripLocale(pathname)
  const localized =
    locale === defaultLocale ? path : normalize(`/${locale}${path === '/' ? '' : path}`)
  if (!existingRoutes.has(localized)) return undefined
  return localized === '/' ? '/' : `${localized}/`
}
