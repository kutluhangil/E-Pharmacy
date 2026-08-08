import { Outlet } from 'react-router-dom'
import { AdminHeader } from './AdminHeader'
import { Sidebar } from './Sidebar'
import styles from './AdminLayout.module.css'

export function AdminLayout() {
  return (
    <div className={styles.shell}>
      <AdminHeader />
      <div className={styles.body}>
        <Sidebar />
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
