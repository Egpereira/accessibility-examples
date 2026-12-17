import type { Locale } from '@i18n/locales'
import { accessibilityTestingStrings } from '@i18n/pages/accessibility-testing'
import { accessibleNamesStrings } from '@i18n/pages/accessible-names'
import { customCheckboxStrings } from '@i18n/pages/elements/custom-checkbox'
import { headingsStrings } from '@i18n/pages/elements/headings'
import { linkStrings } from '@i18n/pages/elements/link'
import { navigationStrings } from '@i18n/pages/elements/navigation'
import { hidingTechniquesStrings } from '@i18n/pages/hiding-techniques'
import type { indexStrings } from '@i18n/pages/index'
import { cookiesStrings } from '@i18n/pages/recipe/cookies'
import { semanticHtmlStrings } from '@i18n/pages/semantic-html'
import { availableLocales } from '@i18n/translations'

type ExampleKey = keyof (typeof indexStrings)['en']['examples']

/** The examples listed on the home page, in order. */
export const examples: { key: ExampleKey; path: string; availableIn: Locale[] }[] = [
  {
    key: 'recipeAccessible',
    path: '/recipe/cookies-1',
    availableIn: availableLocales(cookiesStrings)
  },
  {
    key: 'recipeInaccessible',
    path: '/recipe/cookies-2',
    availableIn: availableLocales(cookiesStrings)
  },
  { key: 'links', path: '/elements/link', availableIn: availableLocales(linkStrings) },
  {
    key: 'semanticHtml',
    path: '/semantic-html',
    availableIn: availableLocales(semanticHtmlStrings)
  },
  { key: 'headings', path: '/elements/headings', availableIn: availableLocales(headingsStrings) },
  {
    key: 'navigation',
    path: '/elements/navigation',
    availableIn: availableLocales(navigationStrings)
  },
  {
    key: 'hidingTechniques',
    path: '/hiding-techniques',
    availableIn: availableLocales(hidingTechniquesStrings)
  },
  {
    key: 'customCheckbox',
    path: '/elements/custom-checkbox',
    availableIn: availableLocales(customCheckboxStrings)
  },
  {
    key: 'accessibleNames',
    path: '/accessible-names',
    availableIn: availableLocales(accessibleNamesStrings)
  },
  {
    key: 'accessibilityTesting',
    path: '/accessibility-testing',
    availableIn: availableLocales(accessibilityTestingStrings)
  }
]
