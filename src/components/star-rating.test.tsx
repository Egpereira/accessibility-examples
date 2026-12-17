import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, test } from 'vitest'
import { InaccessibleStarRating } from './inaccessible-star-rating'
import { StarRating } from './star-rating'

describe('StarRating', () => {
  test('is a group named by its legend, with one radio per star', () => {
    render(<StarRating legend='Rate this example' />)

    const group = screen.getByRole('group', { name: 'Rate this example' })
    expect(screen.getAllByRole('radio')).toHaveLength(5)
    for (const name of ['1', '2', '3', '4', '5']) {
      expect(group).toContainElement(screen.getByRole('radio', { name }))
    }
  })

  test('starts with nothing checked', () => {
    render(<StarRating legend='Rate' />)

    for (const star of screen.getAllByRole('radio')) expect(star).not.toBeChecked()
  })

  test('can be rated with the keyboard alone', async () => {
    const user = userEvent.setup()
    render(<StarRating legend='Rate' />)

    await user.tab()
    expect(screen.getByRole('radio', { name: '1' })).toHaveFocus()

    await user.keyboard(' ')
    expect(screen.getByRole('radio', { name: '1' })).toBeChecked()

    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(screen.getByRole('radio', { name: '3' })).toBeChecked()
    expect(screen.getByRole('radio', { name: '1' })).not.toBeChecked()
  })

  test('checks the star that is clicked', async () => {
    const user = userEvent.setup()
    render(<StarRating legend='Rate' />)

    await user.click(screen.getByRole('radio', { name: '4' }))

    expect(screen.getByRole('radio', { name: '4' })).toBeChecked()
  })

  test('takes the number of stars from range', () => {
    render(<StarRating legend='Rate' range={3} />)

    expect(screen.getAllByRole('radio')).toHaveLength(3)
  })
})

// This rating is broken on purpose, for the lesson. Each test pins one of its gaps, so
// "fixing" it fails here first: update the lesson before the tests.
describe('InaccessibleStarRating', () => {
  test('has no group or name for assistive technology', () => {
    render(<InaccessibleStarRating legend='Rate this example' />)

    expect(screen.queryByRole('group')).not.toBeInTheDocument()
    expect(screen.queryByRole('radiogroup')).not.toBeInTheDocument()
  })

  test('exposes no stars to choose from, and so no checked state', () => {
    render(<InaccessibleStarRating legend='Rate' />)

    expect(screen.queryAllByRole('radio')).toHaveLength(0)
    expect(screen.queryAllByRole('button')).toHaveLength(0)
    expect(screen.queryAllByRole('checkbox')).toHaveLength(0)
  })

  test('cannot be reached with the keyboard', async () => {
    const user = userEvent.setup()
    render(<InaccessibleStarRating legend='Rate' />)

    await user.tab()

    expect(document.body).toHaveFocus()
  })

  test('only fills the stars when clicked', async () => {
    const user = userEvent.setup()
    const { container } = render(<InaccessibleStarRating legend='Rate' />)
    const filled = () => container.querySelectorAll('svg[fill="currentColor"]').length

    await user.click(container.querySelectorAll('.item')[2])

    expect(filled()).toBe(3)
  })
})
