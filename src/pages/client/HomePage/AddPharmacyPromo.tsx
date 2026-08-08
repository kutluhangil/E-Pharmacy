import { Container } from '@/shared/ui/Container'
import { LinkButton } from '@/shared/ui/Button'
import { Icon, type IconName } from '@/shared/ui/Icon'
import styles from './AddPharmacyPromo.module.css'

interface Feature {
  label: string
  icon: IconName
}

const FEATURES: readonly Feature[] = [
  { label: 'Take user orders form online', icon: 'orders' },
  { label: 'Create your shop profile', icon: 'shop' },
  { label: 'Manage your store', icon: 'chart' },
  { label: 'Get more orders', icon: 'truck' },
  { label: 'Storage shed', icon: 'storage' },
]

export function AddPharmacyPromo() {
  return (
    <Container as="section" id="features" aria-labelledby="add-pharmacy-title">
      <div className={styles.panel}>
        <div className={styles.intro}>
          <h2 id="add-pharmacy-title" className={styles.title}>
            Add your local <span className={styles.accent}>pharmacy</span> online now
          </h2>
          <p className={styles.text}>
            Enjoy the convenience of having your prescriptions filled from home by connecting with
            your community pharmacy through our online platform.
          </p>
          <LinkButton to="/medicine-store" size="lg">
            Buy medicine
          </LinkButton>
        </div>

        <ul className={styles.features}>
          {FEATURES.map((feature) => (
            <li key={feature.label} className={styles.feature}>
              <span className={styles.featureIcon}>
                <Icon name={feature.icon} size={28} />
              </span>
              {feature.label}
            </li>
          ))}
        </ul>
      </div>
    </Container>
  )
}
