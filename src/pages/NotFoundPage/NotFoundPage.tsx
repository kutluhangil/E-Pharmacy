import { Container } from '@/shared/ui/Container'
import { LinkButton } from '@/shared/ui/Button'
import styles from './NotFoundPage.module.css'

export default function NotFoundPage() {
  return (
    <Container as="main" className={styles.page}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>This page does not exist</h1>
      <p className={styles.text}>The link may be outdated, or the page has been moved.</p>
      <LinkButton to="/home" size="lg">
        Back to home
      </LinkButton>
    </Container>
  )
}
