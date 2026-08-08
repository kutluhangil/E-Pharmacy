import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import styles from './Misc.module.css'

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  children: ReactNode
}

export function Container({ as: Tag = 'div', className, children, ...rest }: ContainerProps) {
  return (
    <Tag className={[styles.container, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </Tag>
  )
}
