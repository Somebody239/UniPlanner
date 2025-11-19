import React from 'react'

interface ProgressBarProps {
  value: number
  label?: string
  color?: 'primary' | 'secondary' | 'success' | 'warning'
}

export class ProgressBar extends React.Component<ProgressBarProps> {
  private getColor(): string {
    const { color = 'primary' } = this.props

    const colors: Record<NonNullable<ProgressBarProps['color']>, string> = {
      primary: 'bg-primary-600',
      secondary: 'bg-secondary-500',
      success: 'bg-emerald-500',
      warning: 'bg-amber-500',
    }

    return colors[color]
  }

  render() {
    const { value, label } = this.props
    const color = this.getColor()

    return (
      <div>
        {label && <div className="flex items-center justify-between text-sm mb-1 text-gray-600">{label}<span>{Math.round(value)}%</span></div>}
        <div className="h-2 rounded-full bg-gray-100">
          <div className={`h-2 rounded-full ${color}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
        </div>
      </div>
    )
  }
}
