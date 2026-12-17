type LevelPropHeadingProps = {
  level: 1 | 2 | 3 | 4 | 5 | 6
  children: React.ReactNode
  className?: string
}

export const LevelPropHeading = ({
  level,
  children,
  className = ''
}: LevelPropHeadingProps) => {
  const Tag = `h${level}` as const
  return <Tag className={className}>{children}</Tag>
}

