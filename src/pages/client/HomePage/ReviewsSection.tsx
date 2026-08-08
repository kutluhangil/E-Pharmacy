import { Container } from '@/shared/ui/Container'
import { EmptyState, ErrorBox, Loader } from '@/shared/ui/Feedback'
import { Rating } from '@/shared/ui/Rating'
import { fetchTestimonials } from '@/services/firebase/reviews'
import { useAsync } from '@/shared/lib/useAsync'
import styles from './ReviewsSection.module.css'

const TESTIMONIAL_COUNT = 3

export function ReviewsSection() {
  const { data, loading, error } = useAsync(() => fetchTestimonials(TESTIMONIAL_COUNT), [])

  return (
    <Container as="section" aria-labelledby="reviews-title">
      <header className={styles.header}>
        <h2 id="reviews-title" className={styles.title}>
          <span className={styles.accent}>Reviews</span>
        </h2>
        <p className={styles.text}>Search for Medicine, Filter by your location</p>
      </header>

      {loading ? <Loader label="Loading reviews…" /> : null}
      {error ? <ErrorBox message={error} /> : null}
      {data && data.length === 0 ? <EmptyState message="No reviews have been left yet." /> : null}

      {data && data.length > 0 ? (
        <ul className={styles.list}>
          {data.map((review) => (
            <li key={review.id} className={styles.card}>
              <img
                className={styles.avatar}
                src={review.avatar}
                alt=""
                width={64}
                height={64}
                loading="lazy"
                decoding="async"
              />
              <p className={styles.body}>{review.text}</p>
              <p className={styles.author}>{review.author}</p>
              <Rating value={review.rating} />
            </li>
          ))}
        </ul>
      ) : null}
    </Container>
  )
}
