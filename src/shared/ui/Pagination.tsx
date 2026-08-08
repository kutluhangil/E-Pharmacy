import { Icon } from './Icon'
import styles from './Pagination.module.css'

interface PaginationProps {
  page: number
  totalPages: number
  onChange: (page: number) => void
  label?: string
}

/** Returns the page numbers to render, with -1 marking an ellipsis gap. */
function pageWindow(page: number, totalPages: number): number[] {
  if (totalPages <= 4) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (page <= 2) {
    return [1, 2, 3, -1]
  }

  if (page >= totalPages - 1) {
    return [-1, totalPages - 2, totalPages - 1, totalPages]
  }

  return [page - 1, page, page + 1, -1]
}

export function Pagination({ page, totalPages, onChange, label = 'Pagination' }: PaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  const isFirst = page === 1
  const isLast = page === totalPages

  return (
    <nav className={styles.pagination} aria-label={label}>
      <button
        type="button"
        className={styles.item}
        onClick={() => onChange(1)}
        disabled={isFirst}
        aria-label="First page"
      >
        <Icon name="chevrons-left" size={16} />
      </button>
      <button
        type="button"
        className={styles.item}
        onClick={() => onChange(page - 1)}
        disabled={isFirst}
        aria-label="Previous page"
      >
        <Icon name="chevron-left" size={16} />
      </button>

      {pageWindow(page, totalPages).map((entry, index) =>
        entry === -1 ? (
          <span key={`gap-${index}`} className={styles.gap} aria-hidden="true">
            …
          </span>
        ) : (
          <button
            key={entry}
            type="button"
            className={[styles.item, entry === page ? styles.active : ''].filter(Boolean).join(' ')}
            onClick={() => onChange(entry)}
            aria-current={entry === page ? 'page' : undefined}
            aria-label={`Page ${entry}`}
          >
            {entry}
          </button>
        ),
      )}

      <button
        type="button"
        className={styles.item}
        onClick={() => onChange(page + 1)}
        disabled={isLast}
        aria-label="Next page"
      >
        <Icon name="chevron-right" size={16} />
      </button>
      <button
        type="button"
        className={styles.item}
        onClick={() => onChange(totalPages)}
        disabled={isLast}
        aria-label="Last page"
      >
        <Icon name="chevrons-right" size={16} />
      </button>
    </nav>
  )
}
