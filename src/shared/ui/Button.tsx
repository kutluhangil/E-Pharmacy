import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

export type ButtonVariant = 'primary' | 'soft' | 'light' | 'outline' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  block?: boolean
  className?: string
  children: ReactNode
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>

function classNames(
  variant: ButtonVariant,
  size: ButtonSize,
  block: boolean,
  className?: string,
): string {
  return [styles.button, styles[variant], styles[size], block ? styles.block : '', className]
    .filter(Boolean)
    .join(' ')
}

export function Button({
  variant = 'primary',
  size = 'md',
  block = false,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  return (
    <button type={type} className={classNames(variant, size, block, className)} {...rest}>
      {children}
    </button>
  )
}

interface LinkButtonProps extends CommonProps {
  to: string
  state?: unknown
}

export function LinkButton({
  to,
  state,
  variant = 'primary',
  size = 'md',
  block = false,
  className,
  children,
}: LinkButtonProps) {
  return (
    <Link to={to} state={state} className={classNames(variant, size, block, className)}>
      {children}
    </Link>
  )
}
