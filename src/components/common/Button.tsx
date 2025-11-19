import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  fullWidth?: boolean
}

export class Button extends React.Component<ButtonProps> {
  private getVariantClasses(): string {
    const { variant = 'primary' } = this.props

    const variants = {
      primary: 'bg-primary-600 hover:bg-primary-700 text-white',
      secondary: 'bg-secondary-500 hover:bg-secondary-600 text-white',
      outline: 'border-2 border-primary-600 text-primary-600 hover:bg-primary-50',
      ghost: 'text-primary-600 hover:bg-primary-50',
    }

    return variants[variant]
  }

  private getSizeClasses(): string {
    const { size = 'md' } = this.props

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    }

    return sizes[size]
  }

  render() {
    const { children, fullWidth, className = '', ...rest } = this.props
    const variantClasses = this.getVariantClasses()
    const sizeClasses = this.getSizeClasses()
    const widthClasses = fullWidth ? 'w-full' : ''

    return (
      <button
        className={`font-medium rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses} ${sizeClasses} ${widthClasses} ${className}`}
        {...rest}
      >
        {children}
      </button>
    )
  }
}
