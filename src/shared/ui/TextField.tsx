import { forwardRef, useId, useState, type InputHTMLAttributes } from 'react'
import { Icon, type IconName } from './Icon'
import styles from './Field.module.css'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: IconName
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, icon, className, type = 'text', ...rest },
  ref,
) {
  const generatedId = useId()
  const id = rest.id ?? generatedId
  const [revealed, setRevealed] = useState(false)
  const isPassword = type === 'password'
  const inputType = isPassword && revealed ? 'text' : type

  return (
    <div className={[styles.field, className].filter(Boolean).join(' ')}>
      {label ? (
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
      ) : null}

      <div className={styles.control}>
        {icon ? <Icon name={icon} size={18} className={styles.icon} /> : null}

        <input
          {...rest}
          id={id}
          ref={ref}
          type={inputType}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={[styles.input, icon ? styles.withIcon : '', error ? styles.invalid : '']
            .filter(Boolean)
            .join(' ')}
        />

        {isPassword ? (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setRevealed((value) => !value)}
            aria-label={revealed ? 'Hide password' : 'Show password'}
          >
            <Icon name={revealed ? 'eye-off' : 'eye'} size={18} />
          </button>
        ) : null}
      </div>

      {error ? (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
})
