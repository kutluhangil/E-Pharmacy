import { Container } from '@/shared/ui/Container'
import { LinkButton } from '@/shared/ui/Button'
import styles from './PromoBanners.module.css'

interface Banner {
  name: string
  value: string
  caption: string
  action: { label: string; to: string }
  tone: 'green' | 'light' | 'dark'
}

const BANNERS: readonly Banner[] = [
  {
    name: 'Huge Sale',
    value: '70%',
    caption: 'discount on selected medicine',
    action: { label: 'Shop now', to: '/medicine?discount=70' },
    tone: 'green',
  },
  {
    name: 'Secure delivery',
    value: '100%',
    caption: 'guarantee on every order',
    action: { label: 'Read more', to: '/home#features' },
    tone: 'light',
  },
  {
    name: 'Off',
    value: '35%',
    caption: 'on your first pharmacy order',
    action: { label: 'Shop now', to: '/medicine?discount=35' },
    tone: 'dark',
  },
]

export function PromoBanners() {
  return (
    <Container as="section" aria-label="Promotions">
      <ul className={styles.list}>
        {BANNERS.map((banner) => (
          <li key={banner.name} className={[styles.card, styles[banner.tone]].join(' ')}>
            <p className={styles.name}>{banner.name}</p>
            <p className={styles.value}>{banner.value}</p>
            <p className={styles.caption}>{banner.caption}</p>
            <LinkButton
              to={banner.action.to}
              variant={banner.tone === 'green' ? 'light' : 'primary'}
              size="sm"
              className={styles.action}
            >
              {banner.action.label}
            </LinkButton>
          </li>
        ))}
      </ul>
    </Container>
  )
}
