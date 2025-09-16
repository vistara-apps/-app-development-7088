import React from 'react'
import { Home, Package, ChefHat, ShoppingCart } from 'lucide-react'
import { useApp } from '../context/AppContext'

const navItems = [
  { id: 'dashboard', label: 'Home', icon: Home },
  { id: 'pantry', label: 'Pantry', icon: Package },
  { id: 'recipes', label: 'Recipes', icon: ChefHat },
  { id: 'shopping', label: 'Shopping', icon: ShoppingCart },
]

function Navigation() {
  const { state, dispatch } = useApp()

  const handleNavClick = (viewId) => {
    dispatch({ type: 'SET_VIEW', payload: viewId })
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-around items-center h-16">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-md transition-colors ${
                state.currentView === id
                  ? 'text-primary bg-blue-50'
                  : 'text-text-secondary hover:text-primary'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navigation