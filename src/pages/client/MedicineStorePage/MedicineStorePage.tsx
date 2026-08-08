import { useSearchParams } from 'react-router-dom'
import { Container } from '@/shared/ui/Container'
import { EmptyState, ErrorBox, Loader } from '@/shared/ui/Feedback'
import { StoreCard } from '@/features/stores/StoreCard'
import { fetchStores } from '@/services/firebase/stores'
import { useAsync } from '@/shared/lib/useAsync'
import styles from './MedicineStorePage.module.css'

export default function MedicineStorePage() {
  const [searchParams] = useSearchParams()
  const highlighted = searchParams.get('store')
  const { data, loading, error } = useAsync(() => fetchStores(), [])

  return (
    <Container as="section" aria-labelledby="medicine-store-title">
      <h1 id="medicine-store-title" className={styles.title}>
        Medicine store
      </h1>

      {loading ? <Loader label="Loading stores…" /> : null}
      {error ? <ErrorBox message={error} /> : null}
      {data && data.length === 0 ? <EmptyState message="No stores have been added yet." /> : null}

      {data && data.length > 0 ? (
        <ul className={styles.list}>
          {data.map((store) => (
            <li
              key={store.id}
              className={store.id === highlighted ? styles.highlighted : undefined}
              aria-current={store.id === highlighted ? 'true' : undefined}
            >
              <StoreCard store={store} withVisitButton withRating />
            </li>
          ))}
        </ul>
      ) : null}
    </Container>
  )
}
