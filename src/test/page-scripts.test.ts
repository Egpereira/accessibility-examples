// @vitest-environment node
// The scripts the example pages run, in a jsdom window: what they do is part of each lesson.
import { within } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import type { AstroComponentFactory } from 'astro/runtime/server/index.js'
import { describe, expect, test, vi } from 'vitest'
import AccessibilityTestingPage from '../pages/[...locale]/accessibility-testing.astro'
import AccessibleNamesPage from '../pages/[...locale]/accessible-names.astro'
import LinkPage from '../pages/[...locale]/elements/link.astro'
import HidingTechniquesPage from '../pages/[...locale]/hiding-techniques.astro'
import SemanticHtmlPage from '../pages/[...locale]/semantic-html.astro'
import { loadPage } from './render-astro'

const open = async (page: AstroComponentFactory, path: string, locale: 'en' | 'pt-br' = 'en') => {
  const browser = await loadPage(page, { path: locale === 'en' ? path : `/pt-br${path}`, locale })
  const user = userEvent.setup({ document: browser.document })
  return { ...browser, user, screen: within(browser.document.body) }
}

describe.each([
  { name: 'links', page: LinkPage, path: '/elements/link/' },
  { name: 'semantic HTML', page: SemanticHtmlPage, path: '/semantic-html/' },
  { name: 'hiding techniques', page: HidingTechniquesPage, path: '/hiding-techniques/' },
  { name: 'accessibility testing', page: AccessibilityTestingPage, path: '/accessibility-testing/' }
])('the $name page', ({ page, path }) => {
  test("says which example button was clicked, in the page's language", async () => {
    const { document, window } = await open(page, path, 'pt-br')
    const button = document.querySelector('main button') as HTMLButtonElement

    button.click()

    expect(window.alert).toHaveBeenCalledWith(
      `Clicado: ${button.textContent?.trim() || button.getAttribute('aria-label')}`
    )
  })

  test("leaves the header's buttons alone", async () => {
    const { document, window } = await open(page, path)

    for (const id of ['theme-toggle', 'language-button']) document.getElementById(id)?.click()

    expect(window.alert).not.toHaveBeenCalled()
  })
})

describe('the links page', () => {
  const example = async (id: string) => {
    const browser = await open(LinkPage, '/elements/link/')
    const section = browser.document.querySelector(
      `section[aria-labelledby="${id}"]`
    ) as HTMLElement
    const link = section.querySelector('.fake-link') as HTMLElement
    vi.mocked(browser.window.alert).mockClear()
    return { ...browser, link }
  }

  const pressEnter = async ({ user, link }: Awaited<ReturnType<typeof example>>) => {
    link.focus()
    await user.keyboard('{Enter}')
  }

  test('a clickable span works with a mouse, but is out of the tab order', async () => {
    const browser = await example('click')

    expect(browser.link.tabIndex).toBe(-1)
    browser.link.click()
    expect(browser.navigations).toHaveLength(1)
  })

  test('with tabindex it can be focused, but Enter does nothing', async () => {
    const browser = await example('click-index')

    await pressEnter(browser)

    expect(browser.link).toHaveFocus()
    expect(browser.navigations).toHaveLength(0)
  })

  test('with a key handler Enter follows it, but it is not announced as a link', async () => {
    const browser = await example('click-index-keyboard')

    await pressEnter(browser)

    expect(browser.navigations).toHaveLength(1)
    expect(browser.link.getAttribute('role')).toBeNull()
  })

  test('with role="link" as well, Enter follows it and it is announced as a link', async () => {
    const browser = await example('click-index-keyboard-role')

    await pressEnter(browser)

    expect(browser.navigations).toHaveLength(1)
    expect(browser.screen.getAllByRole('link', { name: 'Home page' })).toContain(browser.link)
  })

  test('a real link needs no script', async () => {
    const browser = await example('proper-link')

    expect(browser.link.tagName).toBe('A')
    expect(browser.link.getAttribute('href')).toBe('/')
  })
})

describe('the accessible names page', () => {
  test('the like buttons switch between pressed and not pressed', async () => {
    const { screen, user } = await open(AccessibleNamesPage, '/accessible-names/')
    const [like] = screen.getAllByRole('button', { name: 'Like', pressed: false })

    await user.click(like)
    expect(like).toHaveAttribute('aria-pressed', 'true')

    await user.click(like)
    expect(like).toHaveAttribute('aria-pressed', 'false')
  })
})
