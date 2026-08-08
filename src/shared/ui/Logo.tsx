import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import styles from './Logo.module.css'

interface LogoProps {
  to?: string
  tone?: 'brand' | 'light'
}

export function Logo({ to = '/home', tone = 'brand' }: LogoProps) {
  return (
    <Link
      className={[styles.logo, tone === 'light' ? styles.light : ''].filter(Boolean).join(' ')}
      to={to}
    >
      <Icon name="logo" size={32} className={styles.mark} />
      <span className={styles.word}>E-Pharmacy</span>
    </Link>
  )
}
