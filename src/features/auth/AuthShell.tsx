import type { ReactNode } from 'react'
import { Container } from '@/shared/ui/Container'
import styles from './AuthShell.module.css'

/** Promo half plus form half, shared by the client login and register pages. */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <Container className={styles.shell}>
      <div className={styles.promo}>
        <h1 className={styles.heading}>
          Your medication, delivered Say goodbye to all your{' '}
          <span className={styles.accent}>healthcare</span> worries with us
        </h1>
        <div className={styles.pill} aria-hidden="true" />
      </div>

      <div className={styles.form}>{children}</div>
    </Container>
  )
}
