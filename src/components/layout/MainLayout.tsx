import React from 'react'
import { Sidebar } from './Sidebar'
import { Search, Bell, Sparkles } from 'lucide-react'
import { Outlet } from 'react-router-dom'

export class MainLayout extends React.Component {
  render() {
    return (
      <div className="min-h-screen bg-gray-50">
        <Sidebar />
        <main className="ml-64">
          <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
            <div className="flex items-center justify-between px-10 py-4">
              <div className="relative w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="search"
                  placeholder="Search tasks, universities, scholarships..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex items-center gap-4">
                <button className="relative w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500">
                  <Bell size={18} />
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-accent-500" />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white font-medium">
                  <Sparkles size={18} />
                  Ask Uni AI
                </button>
              </div>
            </div>
          </header>
          <div className="px-10 py-8">
            <Outlet />
          </div>
        </main>
      </div>
    )
  }
}
