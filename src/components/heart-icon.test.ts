// @vitest-environment node
import { within } from '@testing-library/dom'
import { describe, expect, test } from 'vitest'
import { openInBrowser, renderAstro } from '../test/render-astro'
import HeartIcon from './heart-icon.astro'

const render = async (props: Record<string, unknown>) => {
  const { document } = openInBrowser(await renderAstro(HeartIcon, { props }))
  return { svg: document.querySelector('svg') as SVGSVGElement, screen: within(document.body) }
}

describe('HeartIcon', () => {
  test('is hidden from assistive technology by default', async () => {
    const { svg, screen } = await render({ title: 'Like' })

    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  test('with role="img", is an image named by its title', async () => {
    const { screen } = await render({ title: 'Like', role: 'img' })

    expect(screen.getByRole('img', { name: 'Like' })).toBeInTheDocument()
  })

  test('is outlined, or filled when asked', async () => {
    expect((await render({ title: 'Like' })).svg).toHaveAttribute('fill', 'none')
    expect((await render({ title: 'Like', filled: true })).svg).toHaveAttribute(
      'fill',
      'currentColor'
    )
  })
})
