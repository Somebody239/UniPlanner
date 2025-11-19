import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  onClick?: () => void
  hoverable?: boolean
}

export class Card extends React.Component<CardProps> {
  private getPaddingClasses(): string {
    const { padding = 'md' } = this.props

    const paddings = {
      none: '',
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    }

    return paddings[padding]
  }

  render() {
    const { children, className = '', onClick, hoverable } = this.props
    const paddingClasses = this.getPaddingClasses()
    const hoverClasses = hoverable || onClick ? 'hover:shadow-md cursor-pointer' : ''
    const clickHandler = onClick ? { onClick } : {}

    return (
      <div
        className={`bg-white rounded-xl shadow-sm border border-gray-200 transition-shadow duration-200 ${paddingClasses} ${hoverClasses} ${className}`}
        {...clickHandler}
      >
        {children}
      </div>
    )
  }
}
