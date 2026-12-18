// @vitest-environment node
import { describe, expect, test, vi } from 'vitest'
import { openInBrowser, renderAstro, site } from '../test/render-astro'
import Layout from './Layout.astro'

const props = { title: 'Links', description: 'About links' }

const head = async (path: string, availableIn: string[]) => {
  const html = await renderAstro(Layout, { path, props: { ...props, availableIn } })
  const { document } = openInBrowser(html, { path })
  const alternates = Object.fromEntries(
    [...document.querySelectorAll('link[rel="alternate"]')].map((link) => [
      link.getAttribute('hreflang'),
      link.getAttribute('href')
    ])
  )
  return { document, alternates }
}

describe('Layout', () => {
  test('sets the page language from the path', async () => {
    expect((await head('/elements/link/', ['en', 'pt-br'])).document.documentElement.lang).toBe(
      'en'
    )
    expect(
      (await head('/pt-br/elements/link/', ['en', 'pt-br'])).document.documentElement.lang
    ).toBe('pt-BR')
  })

  test('sets the title and description', async () => {
    const { document } = await head('/elements/link/', ['en'])

    expect(document.title).toBe('Links')
    expect(document.querySelector('meta[name="description"]')?.getAttribute('content')).toBe(
      'About links'
    )
  })

  test('links a translated page to each language, with English as the default', async () => {
    const { alternates } = await head('/pt-br/elements/link/', ['en', 'pt-br'])

    expect(alternates).toEqual({
      en: `${site}/elements/link/`,
      'pt-BR': `${site}/pt-br/elements/link/`,
      'x-default': `${site}/elements/link/`
    })
  })

  test('links a page in one language to no alternates', async () => {
    const { alternates } = await head('/elements/link/', ['en'])

    expect(alternates).toEqual({})
  })
})

describe('footer', () => {
  test('credits the author in the page language, linked to their site', async () => {
    for (const [path, text] of [
      ['/elements/link/', 'Built without coffee by Eduardo Pereira'],
      ['/pt-br/elements/link/', 'Feito sem café por Eduardo Pereira']
    ]) {
      const { document } = await head(path, ['en', 'pt-br'])
      const footer = document.querySelector('footer')

      expect(footer?.textContent?.replace(/\s+/g, ' ').trim()).toBe(text)
      expect(footer?.querySelector('a')?.getAttribute('href')).toBe('https://eduardopereira.dev')
    }
  })
})

describe('view analytics', () => {
  const analytics = async (context: string | undefined) => {
    vi.stubEnv('CONTEXT', context)
    const { document } = await head('/elements/link/', ['en'])
    vi.unstubAllEnvs()
    return document.querySelector('script[data-goatcounter]')
  }

  test('the production build loads GoatCounter without blocking the page', async () => {
    const script = await analytics('production')

    expect(script?.getAttribute('src')).toBe('https://gc.zgo.at/count.js')
    expect(script?.hasAttribute('async')).toBe(true)
  })

  test.each([
    { build: 'deploy preview', context: 'deploy-preview' },
    { build: 'branch deploy', context: 'branch-deploy' },
    { build: 'local', context: undefined }
  ])('a $build build counts no views', async ({ context }) => {
    expect(await analytics(context)).toBeNull()
  })
})
