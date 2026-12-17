import { defaultLocale, type Locale, locales } from './locales'

/**
 * A page's strings. English is the source; each other language is added once the
 * page is translated, and must have exactly the same keys.
 */
export type Translations<T> = { [defaultLocale]: T } & Partial<
  Record<Exclude<Locale, typeof defaultLocale>, T>
>

export const availableLocales = <T>(translations: Translations<T>) =>
  locales.filter((locale) => translations[locale] !== undefined)

/** `getStaticPaths` for a page under `src/pages/[...locale]/`: one path per available locale. */
export const localeStaticPaths = <T>(translations: Translations<T>) =>
  availableLocales(translations).map((locale) => ({
    params: { locale: locale === defaultLocale ? undefined : locale },
    props: { locale }
  }))

export const translate = <T>(translations: Translations<T>, locale: Locale): T => {
  const strings = translations[locale]
  if (!strings) throw new Error(`No ${locale} strings for this page`)
  return strings
}
