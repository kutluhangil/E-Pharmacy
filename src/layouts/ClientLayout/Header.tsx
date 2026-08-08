import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Container } from '@/shared/ui/Container'
import { Icon } from '@/shared/ui/Icon'
import { Logo } from '@/shared/ui/Logo'
import { Button, LinkButton } from '@/shared/ui/Button'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { logoutUser } from '@/store/authSlice'
import { selectCartCount, selectUser } from '@/store/selectors'
import { CLIENT_NAV_LINKS } from './navigation'
import { MobileMenu } from './MobileMenu'
import styles from './Header.module.css'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const user = useAppSelector(selectUser)
  const cartCount = useAppSelector(selectCartCount)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  async function onLogout() {
    const result = await dispatch(logoutUser())

    if (logoutUser.rejected.match(result)) {
      toast.error(result.payload?.message ?? 'Logout failed.')
      return
    }

    navigate('/home')
  }

  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Logo />

        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {CLIENT_NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    [styles.navLink, isActive ? styles.navLinkActive : ''].filter(Boolean).join(' ')
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <NavLink to="/cart" className={styles.cart} aria-label={`Cart, ${cartCount} items`}>
            <Icon name="cart" size={22} />
            {cartCount > 0 ? <span className={styles.cartCount}>{cartCount}</span> : null}
          </NavLink>

          {user ? (
            <div className={styles.account}>
              <span className={styles.userName}>{user.name}</span>
              <Button variant="outline" size="sm" onClick={onLogout}>
                Log out
              </Button>
            </div>
          ) : (
            <div className={styles.authLinks}>
              <LinkButton to="/register" variant="soft" size="sm">
                Register
              </LinkButton>
              <LinkButton to="/login" variant="primary" size="sm">
                Login
              </LinkButton>
            </div>
          )}

          <button
            type="button"
            className={styles.burger}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <Icon name="menu" size={24} />
          </button>
        </div>
      </Container>

      {menuOpen ? (
        <MobileMenu user={user} onClose={() => setMenuOpen(false)} onLogout={onLogout} />
      ) : null}
    </header>
  )
}
