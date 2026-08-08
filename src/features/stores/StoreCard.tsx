import { Icon } from '@/shared/ui/Icon'
import { Badge } from '@/shared/ui/Badge'
import { Rating } from '@/shared/ui/Rating'
import { LinkButton } from '@/shared/ui/Button'
import type { Store } from '@/types/models'
import styles from './StoreCard.module.css'

interface StoreCardProps {
  store: Store
  /** The home page cards are links; the store page cards carry a Visit button. */
  withVisitButton?: boolean
  withRating?: boolean
}

export function StoreCard({ store, withVisitButton = false, withRating = false }: StoreCardProps) {
  const address = `${store.street}, ${store.city}`

  return (
    <article className={styles.card}>
      <h3 className={styles.name}>{store.name}</h3>

      <p className={styles.row}>
        <Icon name="location" size={18} className={styles.icon} />
        <span>{address}</span>
      </p>
      <p className={styles.row}>
        <Icon name="phone" size={18} className={styles.icon} />
        <a href={`tel:${store.phone.replace(/\s/g, '')}`}>{store.phone}</a>
      </p>

      <div className={styles.footer}>
        {withVisitButton ? (
          <LinkButton to={`/medicine-store?store=${store.id}`} variant="soft" size="sm">
            Visit Store
          </LinkButton>
        ) : null}

        <div className={styles.status}>
          <Badge tone={store.isOpen ? 'open' : 'closed'}>{store.isOpen ? 'OPEN' : 'CLOSE'}</Badge>
          {withRating ? <Rating value={store.rating} /> : null}
        </div>
      </div>
    </article>
  )
}
