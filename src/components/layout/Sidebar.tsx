import React from 'react'
import { NavLink } from 'react-router-dom'
import { NavigationCoordinator, NavigationItem } from '../../coordinators/NavigationCoordinator'

export class Sidebar extends React.Component {
  private readonly coordinator: NavigationCoordinator
  private readonly groupedNavigation: Record<NavigationItem['category'], NavigationItem[]>

  constructor(props: object) {
    super(props)
    this.coordinator = new NavigationCoordinator()
    this.groupedNavigation = this.coordinator.getNavigationByCategory()
  }

  render() {
    const navigationGroups = Object.entries(this.groupedNavigation)

    return (
      <aside className="fixed top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 z-40">
        <div className="flex flex-col h-full">
          <div className="px-6 py-5 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-primary-600">UniPlanner</h1>
            <p className="text-sm text-gray-500 mt-1">Plan Your Future</p>
          </div>

          <nav className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
            {navigationGroups.map(([category, items]) => (
              <div key={category}>
                <p className="text-xs font-semibold text-gray-400 uppercase mb-2">{category}</p>
                <div className="space-y-1">
                  {items.map((item) => (
                    <NavLink
                      key={item.id}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-150 ${
                          isActive
                            ? 'bg-primary-50 text-primary-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                        }`
                      }
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>

          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <span className="text-primary-700 font-medium">MP</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Maya Patel</p>
                <p className="text-xs text-gray-500">maya@uniplanner.ai</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    )
  }
}
