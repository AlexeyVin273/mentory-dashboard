import type { ButtonProps } from './Button.types'
import styles from './Button.module.css'

export function Button({
  variant = 'primary',
  size = 'md',
  loading,
  icon,
  iconPosition = 'left',
  className,
  children,
  ...nativeProps
}: ButtonProps) {
  const classes = [
    styles.btn,
    styles[variant],
    styles[size],
    loading && styles.loading,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const iconNode = icon && (
    <span className={styles.icon} aria-hidden="true">
      {icon}
    </span>
  )

  const content = (
    <>
      <span className={styles.content}>
        {iconPosition === 'left' && iconNode}
        {children}
        {iconPosition === 'right' && iconNode}
      </span>
      {loading && <span className={styles.spinner} aria-hidden="true" />}
    </>
  )

  if (nativeProps.as === 'a') {
    const { as, href, onClick, ...anchorProps } = nativeProps

    return (
      <a
        {...anchorProps}
        href={loading ? undefined : href}
        onClick={loading ? undefined : onClick}
        aria-busy={loading || anchorProps['aria-busy']}
        className={classes}
      >
        {content}
      </a>
    )
  }

  const { as, type = 'button', ...buttonProps } = nativeProps

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={loading || buttonProps.disabled}
      aria-busy={loading || buttonProps['aria-busy']}
      className={classes}
    >
      {content}
    </button>
  )
}
