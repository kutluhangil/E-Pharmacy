export interface NavLinkItem {
  label: string
  to: string
}

export const CLIENT_NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Home', to: '/home' },
  { label: 'Medicine store', to: '/medicine-store' },
  { label: 'Medicine', to: '/medicine' },
]
