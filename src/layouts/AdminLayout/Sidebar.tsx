import { NavLink } from 'react-router-dom'
import { Icon, type IconName } from '@/shared/ui/Icon'
import styles from './Sidebar.module.css'

interface MenuItem {
  label: string
  to: string
  icon: IconName
}

const MENU_ITEMS: readonly MenuItem[] = [
  { label: 'Dashboard', to: '/dashboard', icon: 'dashboard' },
  { label: 'Orders', to: '/orders', icon: 'orders' },
  { label: 'Products', to: '/products', icon: 'products' },
  { label: 'Customers', to: '/customers', icon: 'users' },
  { label: 'Suppliers', to: '/suppliers', icon: 'suppliers' },
]

export function Sidebar() {
  return (
    <nav className={styles.sidebar} aria-label="Admin navigation">
      <ul className={styles.list}>
        {MENU_ITEMS.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                [styles.link, isActive ? styles.linkActive : ''].filter(Boolean).join(' ')
              }
            >
              <Icon name={item.icon} size={24} />
              <span className={styles.label}>{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
