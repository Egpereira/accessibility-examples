import type { Locale } from '@i18n/locales'
import { accessibilityTestingStrings } from '@i18n/pages/accessibility-testing'
import { accessibleNamesStrings } from '@i18n/pages/accessible-names'
import { customCheckboxStrings } from '@i18n/pages/elements/custom-checkbox'
import { headingsStrings } from '@i18n/pages/elements/headings'
import { linkStrings } from '@i18n/pages/elements/link'
import { navigationStrings } from '@i18n/pages/elements/navigation'
import { hidingTechniquesStrings } from '@i18n/pages/hiding-techniques'
import { recipeStrings } from '@i18n/pages/recipe/index'
import { semanticHtmlStrings } from '@i18n/pages/semantic-html'
import { availableLocales, type Translations } from '@i18n/translations'
import type { CriterionNumber } from './wcag'

/** The home page's groups, in the order the mentorship covers them. */
export const topics = ['semanticHtml', 'hiding', 'names', 'testing', 'talks'] as const
export type Topic = (typeof topics)[number]

export type Example = {
  path: string
  /** The page's dictionary: its title and description are the example's title and summary. */
  strings: Translations<{ title: string; description: string }>
  topic: Topic
  criteria: CriterionNumber[]
  /** Marks the example on the home page as having parts that are inaccessible on purpose. */
  brokenOnPurpose: boolean
  /** Pages the example links to that the home page doesn't list, such as the recipe's results. */
  versions?: string[]
}

/** The examples on the home page, in order within each topic. */
export const examples: Example[] = [
  {
    path: '/elements/link',
    strings: linkStrings,
    topic: 'semanticHtml',
    criteria: ['2.1.1', '2.4.7', '4.1.2'],
    brokenOnPurpose: true
  },
  {
    path: '/semantic-html',
    strings: semanticHtmlStrings,
    topic: 'semanticHtml',
    criteria: ['1.3.1', '4.1.2'],
    brokenOnPurpose: false
  },
  {
    path: '/elements/headings',
    strings: headingsStrings,
    topic: 'semanticHtml',
    criteria: ['1.3.1', '2.4.1', '2.4.6'],
    brokenOnPurpose: false
  },
  {
    path: '/elements/navigation',
    strings: navigationStrings,
    topic: 'semanticHtml',
    criteria: ['1.3.1', '2.4.1', '2.4.8'],
    brokenOnPurpose: false
  },
  {
    path: '/hiding-techniques',
    strings: hidingTechniquesStrings,
    topic: 'hiding',
    criteria: ['2.4.3', '2.4.7', '4.1.2'],
    brokenOnPurpose: true
  },
  {
    path: '/elements/custom-checkbox',
    strings: customCheckboxStrings,
    topic: 'hiding',
    criteria: ['1.4.11', '2.1.1', '2.4.7', '4.1.2'],
    brokenOnPurpose: false
  },
  {
    path: '/accessible-names',
    strings: accessibleNamesStrings,
    topic: 'names',
    criteria: ['1.1.1', '1.3.1', '2.4.4', '2.5.3', '3.3.2', '4.1.2'],
    brokenOnPurpose: false
  },
  {
    path: '/accessibility-testing',
    strings: accessibilityTestingStrings,
    topic: 'testing',
    criteria: ['1.1.1', '1.3.1', '1.4.1', '1.4.3', '2.4.4', '2.4.7', '3.3.2', '4.1.2'],
    brokenOnPurpose: true
  },
  {
    path: '/recipe',
    strings: recipeStrings,
    topic: 'talks',
    criteria: ['1.1.1', '1.3.1', '2.1.1', '4.1.2'],
    // Result B is broken, but saying so here would give away the comparison.
    brokenOnPurpose: false,
    versions: ['/recipe/cookies-1', '/recipe/cookies-2']
  }
]

/** Every page of every example, with its languages, for the tests that visit each one. */
export const examplePages: { path: string; availableIn: Locale[] }[] = examples.flatMap((example) =>
  [example.path, ...(example.versions ?? [])].map((path) => ({
    path,
    availableIn: availableLocales(example.strings)
  }))
)

/** The example a page belongs to, by its path without the locale. */
export const exampleFor = (path: string) => {
  const example = examples.find(
    (candidate) => candidate.path === path || candidate.versions?.includes(path)
  )
  if (!example) throw new Error(`No example at ${path}`)
  return example
}
