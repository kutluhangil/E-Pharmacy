import { Link, NavLink } from 'react-router-dom'
import { Container } from '@/shared/ui/Container'
import { Icon, type IconName } from '@/shared/ui/Icon'
import { Logo } from '@/shared/ui/Logo'
import { CLIENT_NAV_LINKS } from './navigation'
import styles from './Footer.module.css'

interface SocialLink {
  name: string
  icon: IconName
  href: string
}

const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/goITclub/' },
  { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/goitclub/' },
  { name: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/c/GoIT' },
]

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo tone="light" />
            <p className={styles.tagline}>
              Get the medicine to help you feel better, get back to your active life, and enjoy
              every moment
            </p>
          </div>

          <nav className={styles.nav} aria-label="Footer navigation">
            <ul className={styles.navList}>
              {CLIENT_NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} className={styles.navLink}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <ul className={styles.social}>
            {SOCIAL_LINKS.map((link) => (
              <li key={link.name}>
                <a
                  className={styles.socialLink}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={link.name}
                >
                  <Icon name={link.icon} size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© E-Pharmacy 2023. All Rights Reserved</p>
          <ul className={styles.legal}>
            <li>
              <Link to="/home" className={styles.legalLink}>
                Privacy Policy
              </Link>
            </li>
            <li aria-hidden="true" className={styles.divider} />
            <li>
              <Link to="/home" className={styles.legalLink}>
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  )
}
