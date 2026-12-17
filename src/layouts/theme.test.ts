// @vitest-environment node
import { beforeAll, describe, expect, test } from 'vitest'
import { openInBrowser, renderAstro } from '../test/render-astro'
import Layout from './Layout.astro'

type Theme = 'light' | 'dark'

let html: string

beforeAll(async () => {
  html = await renderAstro(Layout, {
    props: { title: 'Test', description: 'Test', availableIn: ['en'] }
  })
})

/** Opens the page with this OS setting and saved choice, and runs its scripts. */
const open = ({ os, saved }: { os: Theme; saved?: string }) => {
  const { window, document } = openInBrowser(html, {
    os,
    beforeParse(window) {
      if (saved) window.localStorage.setItem('theme', saved)
    }
  })
  const toggle = document.getElementById('theme-toggle') as HTMLButtonElement
  return { root: document.documentElement, toggle, storage: window.localStorage }
}

describe('stored choice -> applied theme', () => {
  test.each([
    { os: 'light', saved: undefined, applied: undefined },
    { os: 'dark', saved: undefined, applied: undefined },
    { os: 'light', saved: 'dark', applied: 'dark' },
    { os: 'dark', saved: 'light', applied: 'light' },
    { os: 'light', saved: 'sepia', applied: undefined }
  ] as const)('OS $os, saved $saved -> data-theme $applied', ({ os, saved, applied }) => {
    const { root } = open({ os, saved })

    expect(root.dataset.theme).toBe(applied)
  })
})

describe('theme toggle', () => {
  test('is shown once its script runs', () => {
    const { toggle } = open({ os: 'light' })

    expect(toggle.hidden).toBe(false)
  })

  test("saves a choice that differs from the OS's", () => {
    const { root, toggle, storage } = open({ os: 'light' })

    toggle.click()

    expect(root.dataset.theme).toBe('dark')
    expect(storage.getItem('theme')).toBe('dark')
  })

  test("forgets the choice once it matches the OS's again", () => {
    const { root, toggle, storage } = open({ os: 'light', saved: 'dark' })

    toggle.click()

    expect(root.dataset.theme).toBeUndefined()
    expect(storage.getItem('theme')).toBeNull()
  })

  test('starts from the OS setting', () => {
    const { root, toggle, storage } = open({ os: 'dark' })

    toggle.click()

    expect(root.dataset.theme).toBe('light')
    expect(storage.getItem('theme')).toBe('light')
  })
})
