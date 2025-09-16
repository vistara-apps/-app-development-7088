import React from 'react'
import { useApp } from '../context/AppContext'
import Header from './Header'
import Navigation from './Navigation'
import Dashboard from './pages/Dashboard'
import Pantry from './pages/Pantry'
import Recipes from './pages/Recipes'
import ShoppingLists from './pages/ShoppingLists'

function AppShell() {
  const { state } = useApp()

  const renderCurrentView = () => {
    switch (state.currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'pantry':
        return <Pantry />
      case 'recipes':
        return <Recipes />
      case 'shopping':
        return <ShoppingLists />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {renderCurrentView()}
      </main>
      <Navigation />
    </div>
  )
}

export default AppShell