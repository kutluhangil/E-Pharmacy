import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Icon } from '@/shared/ui/Icon'
import { Button, LinkButton } from '@/shared/ui/Button'
import type { AppUser } from '@/types/models'
import { CLIENT_NAV_LINKS } from './navigation'
import styles from './MobileMenu.module.css'

interface MobileMenuProps {
  user: AppUser | null
  onClose: () => void
  onLogout: () => void
}

export function MobileMenu({ user, onClose, onLogout }: MobileMenuProps) {
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close menu">
          <Icon name="close" size={22} />
        </button>

        <nav aria-label="Mobile navigation">
          <ul className={styles.list}>
            {CLIENT_NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={onClose}
                  className={({ isActive }) =>
                    [styles.link, isActive ? styles.linkActive : ''].filter(Boolean).join(' ')
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.footer}>
          {user ? (
            <Button
              variant="outline"
              block
              onClick={() => {
                onClose()
                onLogout()
              }}
            >
              Log out
            </Button>
          ) : (
            <>
              <LinkButton to="/register" variant="soft" block>
                Register
              </LinkButton>
              <LinkButton to="/login" variant="primary" block>
                Login
              </LinkButton>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
