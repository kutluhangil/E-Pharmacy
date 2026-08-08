import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Logo } from '@/shared/ui/Logo'
import { Button } from '@/shared/ui/Button'
import { Icon } from '@/shared/ui/Icon'
import { logoutUser } from '@/store/authSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { selectUser } from '@/store/selectors'
import styles from './AdminHeader.module.css'

export function AdminHeader() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const user = useAppSelector(selectUser)

  async function onLogout() {
    const result = await dispatch(logoutUser())

    if (logoutUser.rejected.match(result)) {
      toast.error(result.payload?.message ?? 'Logout failed.')
      return
    }

    navigate('/admin/login')
  }

  return (
    <header className={styles.header}>
      <Logo to="/dashboard" />

      <div className={styles.titles}>
        <p className={styles.title}>Medicine Store</p>
        <p className={styles.meta}>
          <Link to="/dashboard" className={styles.subtitleLink}>
            Dashboard
          </Link>
          <span className={styles.divider} aria-hidden="true" />
          <span className={styles.email}>{user ? `/${user.email}` : ''}</span>
        </p>
      </div>

      <Button variant="outline" size="sm" onClick={onLogout} className={styles.logout}>
        <Icon name="logout" size={16} />
        Log out
      </Button>
    </header>
  )
}
