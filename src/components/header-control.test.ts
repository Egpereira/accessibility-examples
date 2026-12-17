// @vitest-environment node
import { describe, expect, test } from 'vitest'
import { openInBrowser, renderAstro } from '../test/render-astro'
import HeaderControl from './header-control.astro'

const render = async (props: Record<string, unknown>) => {
  const { document } = openInBrowser(await renderAstro(HeaderControl, { props }))
  return document.body.firstElementChild as HTMLElement
}

describe('HeaderControl', () => {
  test('is a link when given an address', async () => {
    const control = await render({ href: '/pt-br/' })

    expect(control.tagName).toBe('A')
    expect(control.getAttribute('href')).toBe('/pt-br/')
    expect(control.hasAttribute('type')).toBe(false)
  })

  test('is a button that submits nothing otherwise', async () => {
    const control = await render({ id: 'theme-toggle' })

    expect(control.tagName).toBe('BUTTON')
    expect(control.getAttribute('type')).toBe('button')
    expect(control.id).toBe('theme-toggle')
  })

  test('passes other attributes through', async () => {
    const control = await render({ popovertarget: 'language-menu', hidden: true })

    expect(control.getAttribute('popovertarget')).toBe('language-menu')
    expect(control.hidden).toBe(true)
  })
})
