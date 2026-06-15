import type { ButtonHTMLAttributes } from 'react'
import './Button.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style of the button. */
  variant?: 'primary' | 'secondary'
}

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  const classes = ['tc-button', `tc-button--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return <button className={classes} {...props} />
}
