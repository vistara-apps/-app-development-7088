import React from 'react'
import { useApp } from '../../context/AppContext'
import { AlertTriangle, TrendingUp, Package, Clock } from 'lucide-react'
import { isAfter, isBefore, parseISO, addDays, formatDistanceToNow } from 'date-fns'

function Dashboard() {
  const { state, dispatch } = useApp()

  const expiringItems = state.pantryItems.filter(item => {
    const expirationDate = parseISO(item.expirationDate)
    const threeDaysFromNow = addDays(new Date(), 3)
    return isAfter(expirationDate, new Date()) && isBefore(expirationDate, threeDaysFromNow)
  })

  const expiredItems = state.pantryItems.filter(item => {
    const expirationDate = parseISO(item.expirationDate)
    return isBefore(expirationDate, new Date())
  })

  const suggestedRecipes = state.recipes.filter(recipe => {
    const availableIngredients = state.pantryItems.map(item => item.name.toLowerCase())
    const recipeIngredients = recipe.ingredients.map(ing => ing.toLowerCase())
    const matchCount = recipeIngredients.filter(ing => 
      availableIngredients.some(avail => avail.includes(ing.toLowerCase()) || ing.includes(avail))
    ).length
    return matchCount >= recipeIngredients.length * 0.6 // At least 60% match
  })

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-text-primary">Dashboard</h2>
        <p className="text-text-secondary mt-1 sm:mt-0">Welcome back! Here's your pantry overview.</p>
      </div>

      {/* Alerts */}
      {(expiringItems.length > 0 || expiredItems.length > 0) && (
        <div className="space-y-3">
          {expiredItems.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-red-800">Items have expired</h3>
                  <div className="mt-2 text-sm text-red-700">
                    {expiredItems.map((item, index) => (
                      <span key={item.itemId}>
                        {item.name}
                        {index < expiredItems.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {expiringItems.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start">
                <Clock className="h-5 w-5 text-yellow-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h3 className="text-sm font-medium text-yellow-800">Items expiring soon</h3>
                  <div className="mt-2 text-sm text-yellow-700">
                    {expiringItems.map((item, index) => (
                      <span key={item.itemId}>
                        {item.name} (expires {formatDistanceToNow(parseISO(item.expirationDate), { addSuffix: true })})
                        {index < expiringItems.length - 1 ? ', ' : ''}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <Package className="h-8 w-8 text-primary" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-text-primary">{state.pantryItems.length}</p>
              <p className="text-sm text-text-secondary">Items in pantry</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <TrendingUp className="h-8 w-8 text-accent" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-text-primary">{suggestedRecipes.length}</p>
              <p className="text-sm text-text-secondary">Recipe matches</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <AlertTriangle className="h-8 w-8 text-yellow-500" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-text-primary">{expiringItems.length}</p>
              <p className="text-sm text-text-secondary">Expiring soon</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <Clock className="h-8 w-8 text-red-500" />
            <div className="ml-4">
              <p className="text-2xl font-bold text-text-primary">{expiredItems.length}</p>
              <p className="text-sm text-text-secondary">Expired items</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Suggested Recipes */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Suggested Recipes</h3>
            <button 
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'recipes' })}
              className="text-primary text-sm font-medium hover:underline"
            >
              View all
            </button>
          </div>
          <div className="space-y-3">
            {suggestedRecipes.slice(0, 3).map(recipe => (
              <div key={recipe.recipeId} className="flex items-center p-3 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <h4 className="font-medium text-text-primary">{recipe.name}</h4>
                  <p className="text-sm text-text-secondary">
                    {recipe.prepTime + recipe.cookTime} min • {recipe.difficulty}
                  </p>
                </div>
                <ChefHat className="h-5 w-5 text-text-secondary" />
              </div>
            ))}
            {suggestedRecipes.length === 0 && (
              <p className="text-text-secondary text-sm text-center py-4">
                No recipe matches found. Add more ingredients to your pantry!
              </p>
            )}
          </div>
        </div>

        {/* Recent Items */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Recent Items</h3>
            <button 
              onClick={() => dispatch({ type: 'SET_VIEW', payload: 'pantry' })}
              className="text-primary text-sm font-medium hover:underline"
            >
              View pantry
            </button>
          </div>
          <div className="space-y-3">
            {state.pantryItems
              .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
              .slice(0, 4)
              .map(item => (
                <div key={item.itemId} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <div>
                    <h4 className="font-medium text-text-primary">{item.name}</h4>
                    <p className="text-sm text-text-secondary">{item.quantity}</p>
                  </div>
                  <span className="text-xs text-text-secondary">
                    {formatDistanceToNow(parseISO(item.addedDate), { addSuffix: true })}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard