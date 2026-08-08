import { Link } from 'react-router-dom'
import { Container } from '@/shared/ui/Container'
import { EmptyState, ErrorBox, Loader } from '@/shared/ui/Feedback'
import { StoreCard } from '@/features/stores/StoreCard'
import { fetchRandomStores } from '@/services/firebase/stores'
import { useAsync } from '@/shared/lib/useAsync'
import styles from './NearestStores.module.css'

const STORE_COUNT = 6

export function NearestStores() {
  const { data, loading, error } = useAsync(() => fetchRandomStores(STORE_COUNT), [])

  return (
    <Container as="section" aria-labelledby="nearest-stores-title">
      <header className={styles.header}>
        <h2 id="nearest-stores-title" className={styles.title}>
          Your Nearest <span className={styles.accent}>Medicine Store</span>
        </h2>
        <p className={styles.text}>Search for Medicine, Filter by your location</p>
      </header>

      {loading ? <Loader label="Loading stores…" /> : null}
      {error ? <ErrorBox message={error} /> : null}
      {data && data.length === 0 ? <EmptyState message="No stores have been added yet." /> : null}

      {data && data.length > 0 ? (
        <ul className={styles.list}>
          {data.map((store) => (
            <li key={store.id}>
              <Link to={`/medicine-store?store=${store.id}`} className={styles.link}>
                <StoreCard store={store} />
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </Container>
  )
}
