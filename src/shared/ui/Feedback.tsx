import styles from './Misc.module.css'

export function Loader({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className={styles.loader} role="status">
      <span className={styles.spinner} aria-hidden="true" />
      {label}
    </div>
  )
}

export function EmptyState({ message }: { message: string }) {
  return <p className={styles.empty}>{message}</p>
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <p className={styles.errorBox} role="alert">
      {message}
    </p>
  )
}
