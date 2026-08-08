import { useState, type ReactNode } from 'react'
import { Button } from '@/shared/ui/Button'
import { TextField } from '@/shared/ui/TextField'
import { Icon } from '@/shared/ui/Icon'
import styles from './AdminSection.module.css'

interface AdminSectionProps {
  title: string
  filterPlaceholder: string
  filterLabel: string
  onFilter: (term: string) => void
  addLabel?: string
  onAdd?: () => void
  children: ReactNode
}

/** Title row, name filter and optional "add" action shared by the panel pages. */
export function AdminSection({
  title,
  filterPlaceholder,
  filterLabel,
  onFilter,
  addLabel,
  onAdd,
  children,
}: AdminSectionProps) {
  const [term, setTerm] = useState('')

  return (
    <section aria-labelledby="admin-section-title">
      <div className={styles.toolbar}>
        <form
          className={styles.filter}
          onSubmit={(event) => {
            event.preventDefault()
            onFilter(term)
          }}
        >
          <TextField
            placeholder={filterPlaceholder}
            aria-label={filterLabel}
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            className={styles.input}
          />
          <Button type="submit">Filter</Button>
        </form>

        {addLabel && onAdd ? (
          <Button variant="soft" onClick={onAdd} className={styles.add}>
            <Icon name="plus" size={16} />
            {addLabel}
          </Button>
        ) : null}
      </div>

      <h1 id="admin-section-title" className={styles.title}>
        {title}
      </h1>

      {children}
    </section>
  )
}
