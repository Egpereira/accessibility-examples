import { Star } from 'lucide-react'

type Props = {
  className?: string
  filled?: boolean
}

export const StarIcon = ({ className, filled = false }: Props) => (
  <Star size='1em' className={className} fill={filled ? 'currentColor' : 'none'} aria-hidden />
)
