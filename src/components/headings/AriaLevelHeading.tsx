type AriaLevelHeadingProps = {
  level: 1 | 2 | 3 | 4 | 5 | 6
  children: React.ReactNode
  className?: string
}

export const AriaLevelHeading = ({
  level,
  children,
  className = ''
}: AriaLevelHeadingProps) => {
  // Using h2 as the base element but adjusting the semantic level with aria-level
  return (
    <h2 className={className} aria-level={level}>
      {children}
    </h2>
  )
}

