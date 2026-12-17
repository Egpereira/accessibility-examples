import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { examplePages } from '../src/examples'

type Theme = 'light' | 'dark'
/** Rule id -> number of elements that break it. */
type Violations = Record<string, number>

/**
 * The barriers each intentionally inaccessible example teaches, by theme. A page that isn't
 * here must have none. The counts are exact, so a new violation fails, and so does fixing one
 * of these by mistake.
 */
const expected: Record<string, Partial<Record<Theme, Violations>>> = {
  '/accessibility-testing': {
    light: {
      'button-name': 1,
      'color-contrast': 2,
      'heading-order': 1,
      'image-alt': 2,
      label: 2,
      'link-name': 1
    },
    // In dark mode the link's color passes contrast with the page, but not with the text around it.
    dark: {
      'button-name': 1,
      'color-contrast': 1,
      'heading-order': 1,
      'image-alt': 2,
      label: 2,
      'link-in-text-block': 1,
      'link-name': 1
    }
  },
  // The aria-labelledby and naming-priority demos show the name replacing the visible text.
  '/accessible-names': {
    light: { 'label-content-name-mismatch': 2 },
    dark: { 'label-content-name-mismatch': 2 }
  },
  '/hiding-techniques': {
    light: { 'aria-hidden-focus': 1 },
    dark: { 'aria-hidden-focus': 1 }
  },
  // Lighthouse doesn't weigh page-has-heading-one, so this page still scores 100 there.
  '/recipe/cookies-2': {
    light: { 'page-has-heading-one': 1 },
    dark: { 'page-has-heading-one': 1 }
  }
}

const pages = [{ path: '', availableIn: ['en', 'pt-br'] }, ...examplePages]

for (const { path, availableIn } of pages) {
  for (const locale of availableIn) {
    for (const theme of ['light', 'dark'] as const) {
      const url = `${locale === 'en' ? '' : `/${locale}`}${path}/`

      test(`${url} in ${theme} mode`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: theme })
        await page.goto(url)

        const { violations } = await new AxeBuilder({ page }).analyze()
        const found = Object.fromEntries(violations.map((v) => [v.id, v.nodes.length]))

        expect(found).toEqual(expected[path]?.[theme] ?? {})
      })
    }
  }
}
