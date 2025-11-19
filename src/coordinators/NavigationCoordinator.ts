import { LayoutDashboard, GraduationCap, Target, Lightbulb, TrendingUp, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavigationItem {
  id: string
  label: string
  path: string
  icon: LucideIcon
  category: 'overview' | 'portfolio' | 'growth'
}

export class NavigationCoordinator {
  private readonly items: NavigationItem[]

  constructor() {
    this.items = [
      { id: 'dashboard', label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, category: 'overview' },
      { id: 'portfolio', label: 'Portfolio', path: '/portfolio', icon: GraduationCap, category: 'portfolio' },
      { id: 'targets', label: 'Targets', path: '/targets', icon: Target, category: 'growth' },
      { id: 'recommendations', label: 'Recommendations', path: '/recommendations', icon: Lightbulb, category: 'growth' },
      { id: 'opportunities', label: 'Opportunities', path: '/opportunities', icon: TrendingUp, category: 'growth' },
      { id: 'universities', label: 'Universities', path: '/universities', icon: Search, category: 'overview' },
    ]
  }

  public getNavigationByCategory(): Record<NavigationItem['category'], NavigationItem[]> {
    return this.items.reduce((acc, item) => {
      if (!acc[item.category]) {
        acc[item.category] = []
      }
      acc[item.category].push(item)
      return acc
    }, {} as Record<NavigationItem['category'], NavigationItem[]>)
  }

  public getAll(): NavigationItem[] {
    return [...this.items]
  }
}
