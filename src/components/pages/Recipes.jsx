import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { ChefHat, Clock, Users, Filter, Star } from 'lucide-react'

function Recipes() {
  const { state } = useApp()
  const [filterDifficulty, setFilterDifficulty] = useState('all')
  const [filterDietary, setFilterDietary] = useState('all')

  const availableIngredients = state.pantryItems.map(item => item.name.toLowerCase())

  const getRecipeMatchScore = (recipe) => {
    const recipeIngredients = recipe.ingredients.map(ing => ing.toLowerCase())
    const matchCount = recipeIngredients.filter(ing => 
      availableIngredients.some(avail => avail.includes(ing) || ing.includes(avail))
    ).length
    return (matchCount / recipeIngredients.length) * 100
  }

  const filteredRecipes = state.recipes
    .map(recipe => ({
      ...recipe,
      matchScore: getRecipeMatchScore(recipe)
    }))
    .filter(recipe => {
      const matchesDifficulty = filterDifficulty === 'all' || recipe.difficulty === filterDifficulty
      const matchesDietary = filterDietary === 'all' || recipe.dietaryTags.includes(filterDietary)
      return matchesDifficulty && matchesDietary
    })
    .sort((a, b) => b.matchScore - a.matchScore)

  const difficulties = ['all', 'easy', 'medium', 'hard']
  const dietaryOptions = ['all', 'vegetarian', 'vegan', 'gluten-free', 'high-protein']

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-text-primary">Recipes</h2>
        <p className="text-text-secondary mt-1 sm:mt-0">
          {filteredRecipes.length} recipes available
        </p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-text-secondary" />
            <span className="text-sm font-medium text-text-primary">Difficulty:</span>
            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="border border-border rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {difficulties.map(difficulty => (
                <option key={difficulty} value={difficulty}>
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-text-primary">Dietary:</span>
            <select
              value={filterDietary}
              onChange={(e) => setFilterDietary(e.target.value)}
              className="border border-border rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {dietaryOptions.map(option => (
                <option key={option} value={option}>
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Recipe Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecipes.map(recipe => (
          <div key={recipe.recipeId} className="card hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-bold text-lg text-text-primary flex-1">{recipe.name}</h3>
              <div className="flex items-center ml-2">
                <Star className={`h-4 w-4 ${recipe.matchScore >= 80 ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
                <span className="text-sm text-text-secondary ml-1">{Math.round(recipe.matchScore)}%</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                {recipe.prepTime + recipe.cookTime} min
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {recipe.servings} servings
              </div>
              <span className="bg-gray-100 px-2 py-1 rounded text-xs">
                {recipe.difficulty}
              </span>
            </div>

            {/* Ingredients */}
            <div className="mb-4">
              <h4 className="font-medium text-text-primary mb-2 text-sm">Ingredients:</h4>
              <div className="space-y-1">
                {recipe.ingredients.map((ingredient, index) => {
                  const isAvailable = availableIngredients.some(avail => 
                    avail.includes(ingredient.toLowerCase()) || ingredient.toLowerCase().includes(avail)
                  )
                  return (
                    <div key={index} className="flex items-center text-sm">
                      <div className={`w-2 h-2 rounded-full mr-2 ${isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={isAvailable ? 'text-text-primary' : 'text-text-secondary line-through'}>
                        {ingredient}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Dietary Tags */}
            <div className="flex flex-wrap gap-1 mb-4">
              {recipe.dietaryTags.map(tag => (
                <span key={tag} className="bg-accent/10 text-accent px-2 py-1 rounded text-xs">
                  {tag}
                </span>
              ))}
            </div>

            {/* Instructions Preview */}
            <div className="mb-4">
              <h4 className="font-medium text-text-primary mb-2 text-sm">Instructions:</h4>
              <ol className="text-sm text-text-secondary space-y-1">
                {recipe.instructions.slice(0, 2).map((step, index) => (
                  <li key={index} className="flex">
                    <span className="text-primary font-medium mr-2">{index + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
                {recipe.instructions.length > 2 && (
                  <li className="text-text-secondary italic">
                    +{recipe.instructions.length - 2} more steps...
                  </li>
                )}
              </ol>
            </div>

            <button className="w-full btn-primary">
              <ChefHat className="h-4 w-4 mr-2" />
              Cook This Recipe
            </button>
          </div>
        ))}
      </div>

      {filteredRecipes.length === 0 && (
        <div className="text-center py-12">
          <ChefHat className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No recipes found</h3>
          <p className="text-text-secondary">
            Try adjusting your filters or add more ingredients to your pantry.
          </p>
        </div>
      )}
    </div>
  )
}

export default Recipes