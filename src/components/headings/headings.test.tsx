import { render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { AriaLevelHeading, H, LevelPropHeading, NestedContextExample, Section } from '.'

const levels = [1, 2, 3, 4, 5, 6] as const

describe('LevelPropHeading', () => {
  test.each(levels)('level %i renders an h%i', (level) => {
    render(<LevelPropHeading level={level}>Title</LevelPropHeading>)

    expect(screen.getByRole('heading', { name: 'Title' }).tagName).toBe(`H${level}`)
  })
})

describe('AriaLevelHeading', () => {
  test.each(levels)('level %i is exposed as level %i on an h2', (level) => {
    render(<AriaLevelHeading level={level}>Title</AriaLevelHeading>)

    const heading = screen.getByRole('heading', { name: 'Title', level })
    expect(heading.tagName).toBe('H2')
  })
})

describe('Section and H', () => {
  test('each Section adds a level', () => {
    render(
      <Section>
        <H>One</H>
        <Section>
          <H>Two</H>
        </Section>
      </Section>
    )

    expect(screen.getByRole('heading', { name: 'One', level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Two', level: 2 })).toBeInTheDocument()
  })

  test('stops at level 6', () => {
    render(
      <Section>
        <Section>
          <Section>
            <Section>
              <Section>
                <Section>
                  <Section>
                    <H>Deep</H>
                  </Section>
                </Section>
              </Section>
            </Section>
          </Section>
        </Section>
      </Section>
    )

    expect(screen.getByRole('heading', { name: 'Deep', level: 6 })).toBeInTheDocument()
  })

  test('throws outside a Section', () => {
    // React logs the error it rethrows; keep the test output clean.
    const consoleError = console.error
    console.error = () => {}
    try {
      expect(() => render(<H>Lost</H>)).toThrow('Heading must be inside a Section!')
    } finally {
      console.error = consoleError
    }
  })
})

describe('NestedContextExample', () => {
  test('nests its headings four levels deep', () => {
    render(
      <NestedContextExample
        labels={{ title: 'Title', heading: 'Heading', subHeading: 'Sub', subSubHeading: 'SubSub' }}
      />
    )

    expect(screen.getAllByRole('heading', { name: 'Title', level: 1 })).toHaveLength(1)
    expect(screen.getAllByRole('heading', { name: 'Heading', level: 2 })).toHaveLength(3)
    expect(screen.getAllByRole('heading', { name: 'Sub', level: 3 })).toHaveLength(3)
    expect(screen.getAllByRole('heading', { name: 'SubSub', level: 4 })).toHaveLength(3)
  })
})
