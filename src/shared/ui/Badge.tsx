import type { ReactNode } from 'react'
import styles from './Misc.module.css'

export type BadgeTone = 'open' | 'closed' | 'neutral' | 'warning'

const TONE_CLASS: Record<BadgeTone, string> = {
  open: styles.badgeOpen!,
  closed: styles.badgeClosed!,
  neutral: styles.badgeNeutral!,
  warning: styles.badgeWarning!,
}

interface BadgeProps {
  tone: BadgeTone
  children: ReactNode
}

export function Badge({ tone, children }: BadgeProps) {
  return <span className={`${styles.badge} ${TONE_CLASS[tone]}`}>{children}</span>
}
