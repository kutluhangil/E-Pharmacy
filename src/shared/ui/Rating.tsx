import { Icon } from './Icon'
import styles from './Misc.module.css'

interface RatingProps {
  value: number
  max?: number
  size?: number
}

export function Rating({ value, max = 5, size = 14 }: RatingProps) {
  const filled = Math.round(value)

  return (
    <span className={styles.rating} aria-label={`Rating ${value} out of ${max}`}>
      {Array.from({ length: max }, (_, index) => (
        <Icon
          key={index}
          name="star"
          size={size}
          className={index < filled ? undefined : styles.ratingEmpty}
        />
      ))}
    </span>
  )
}
