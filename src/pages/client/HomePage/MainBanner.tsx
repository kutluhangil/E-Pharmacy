import { Container } from '@/shared/ui/Container'
import { LinkButton } from '@/shared/ui/Button'
import styles from './MainBanner.module.css'

export function MainBanner() {
  return (
    <Container as="section" className={styles.banner}>
      <div className={styles.content}>
        <h1 className={styles.title}>
          Your medication <span className={styles.accent}>delivered</span>
        </h1>
        <p className={styles.text}>Say goodbye to all your healthcare worries with us</p>
        <LinkButton to="/medicine" size="lg" className={styles.cta}>
          Buy medicine
        </LinkButton>
      </div>

      <div className={styles.art} aria-hidden="true">
        <span className={styles.pill} />
        <span className={styles.capsule} />
      </div>
    </Container>
  )
}
