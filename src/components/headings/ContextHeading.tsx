import type { ReactNode } from 'react'
import { createContext, useContext } from 'react'

export const LevelContext = createContext(0)

type SectionProps = {
  className?: string
  children: ReactNode
}

export const Section = ({ className = '', children }: SectionProps) => {
  const level = useContext(LevelContext)
  return (
    <section className={className}>
      <LevelContext value={level + 1}>{children}</LevelContext>
    </section>
  )
}

type HProps = {
  children: ReactNode
  className?: string
}

export const H = ({ children, className = '' }: HProps) => {
  const level = useContext(LevelContext)

  if (level === 0) {
    throw Error('Heading must be inside a Section!')
  }

  const headingLevel = Math.min(level, 6)
  const Heading = `h${headingLevel}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  return <Heading className={className}>{children}</Heading>
}
