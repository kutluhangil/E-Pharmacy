import { useState } from 'react'
import { Pagination } from '@/shared/ui/Pagination'
import { Rating } from '@/shared/ui/Rating'
import { EmptyState, ErrorBox, Loader } from '@/shared/ui/Feedback'
import { fetchProductReviews, REVIEWS_PAGE_SIZE } from '@/services/firebase/reviews'
import { useAsync } from '@/shared/lib/useAsync'
import { formatRelativeDate } from '@/shared/lib/format'
import type { Product } from '@/types/models'
import styles from './ProductTabs.module.css'

type Tab = 'description' | 'reviews'

export function ProductTabs({ product }: { product: Product }) {
  const [tab, setTab] = useState<Tab>('description')
  const [page, setPage] = useState(1)

  const reviews = useAsync(
    () =>
      tab === 'reviews'
        ? fetchProductReviews(product.id, page, REVIEWS_PAGE_SIZE)
        : Promise.resolve(null),
    [product.id, page, tab],
  )

  return (
    <div className={styles.panel}>
      <div className={styles.tabs} role="tablist" aria-label="Product information">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'description'}
          className={[styles.tab, tab === 'description' ? styles.tabActive : '']
            .filter(Boolean)
            .join(' ')}
          onClick={() => setTab('description')}
        >
          Description
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'reviews'}
          className={[styles.tab, tab === 'reviews' ? styles.tabActive : '']
            .filter(Boolean)
            .join(' ')}
          onClick={() => setTab('reviews')}
        >
          Reviews
        </button>
      </div>

      {tab === 'description' ? (
        <div className={styles.description}>
          {product.description.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      ) : (
        <div>
          {reviews.loading ? <Loader label="Loading reviews…" /> : null}
          {reviews.error ? <ErrorBox message={reviews.error} /> : null}
          {reviews.data && reviews.data.items.length === 0 ? (
            <EmptyState message="This product has no reviews yet." />
          ) : null}

          {reviews.data && reviews.data.items.length > 0 ? (
            <>
              <ul className={styles.reviews}>
                {reviews.data.items.map((review) => (
                  <li key={review.id} className={styles.review}>
                    <div className={styles.reviewHead}>
                      <p className={styles.author}>{review.author}</p>
                      <Rating value={review.rating} />
                    </div>
                    <p className={styles.date}>{formatRelativeDate(review.createdAt)}</p>
                    <p className={styles.text}>{review.text}</p>
                  </li>
                ))}
              </ul>

              <div className={styles.pagination}>
                <Pagination
                  page={reviews.data.page}
                  totalPages={reviews.data.totalPages}
                  onChange={setPage}
                  label="Review pages"
                />
              </div>
            </>
          ) : null}
        </div>
      )}
    </div>
  )
}
