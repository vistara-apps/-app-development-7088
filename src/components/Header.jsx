import React from 'react'
import { Bell, User } from 'lucide-react'
import { useApp } from '../context/AppContext'

function Header() {
  const { state } = useApp()
  const unreadNotifications = state.notifications.length

  return (
    <header className="bg-surface shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">PantryPal</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="relative p-2 text-text-secondary hover:text-primary transition-colors">
              <Bell className="h-6 w-6" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>
            
            <button className="flex items-center space-x-2 p-2 text-text-secondary hover:text-primary transition-colors">
              <User className="h-6 w-6" />
              <span className="hidden sm:block text-sm font-medium">
                {state.user.email.split('@')[0]}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header