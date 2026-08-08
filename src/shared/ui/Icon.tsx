export type IconName =
  | 'logo'
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'location'
  | 'phone'
  | 'search'
  | 'filter'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevrons-left'
  | 'chevrons-right'
  | 'star'
  | 'cart'
  | 'menu'
  | 'close'
  | 'user'
  | 'users'
  | 'box'
  | 'dashboard'
  | 'orders'
  | 'products'
  | 'suppliers'
  | 'logout'
  | 'edit'
  | 'trash'
  | 'plus'
  | 'calendar'
  | 'truck'
  | 'shop'
  | 'chart'
  | 'storage'
  | 'check'
  | 'eye'
  | 'eye-off'

interface IconProps {
  name: IconName
  size?: number
  className?: string
}

/** Every icon is referenced from the single sprite in /public/sprite.svg. */
export function Icon({ name, size = 20, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} aria-hidden="true" focusable="false">
      <use href={`/sprite.svg#icon-${name}`} />
    </svg>
  )
}
