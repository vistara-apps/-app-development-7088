import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { addDays, isAfter, isBefore, parseISO } from 'date-fns'

const AppContext = createContext()

const initialState = {
  user: {
    userId: '1',
    email: 'user@example.com',
    preferences: {
      dietary: ['vegetarian'],
      cuisine: ['italian', 'mediterranean']
    },
    subscriptionStatus: 'free'
  },
  pantryItems: [
    {
      itemId: '1',
      userId: '1',
      name: 'Tomatoes',
      quantity: '5 pieces',
      expirationDate: '2024-01-25',
      addedDate: '2024-01-20',
      purchaseLocation: 'Whole Foods',
      category: 'vegetables'
    },
    {
      itemId: '2',
      userId: '1',
      name: 'Chicken Breast',
      quantity: '2 lbs',
      expirationDate: '2024-01-23',
      addedDate: '2024-01-20',
      purchaseLocation: 'Kroger',
      category: 'meat'
    },
    {
      itemId: '3',
      userId: '1',
      name: 'Rice',
      quantity: '1 bag',
      expirationDate: '2025-01-20',
      addedDate: '2024-01-20',
      purchaseLocation: 'Walmart',
      category: 'grains'
    },
    {
      itemId: '4',
      userId: '1',
      name: 'Olive Oil',
      quantity: '500ml',
      expirationDate: '2024-12-20',
      addedDate: '2024-01-20',
      purchaseLocation: 'Costco',
      category: 'oils'
    }
  ],
  recipes: [
    {
      recipeId: '1',
      name: 'Mediterranean Chicken Rice Bowl',
      ingredients: ['Chicken Breast', 'Rice', 'Tomatoes', 'Olive Oil'],
      instructions: [
        'Season chicken breast with salt and pepper',
        'Heat olive oil in a pan',
        'Cook chicken until golden brown',
        'Cook rice according to package instructions',
        'Dice tomatoes',
        'Serve chicken over rice with tomatoes'
      ],
      prepTime: 15,
      cookTime: 25,
      dietaryTags: ['gluten-free', 'high-protein'],
      difficulty: 'easy',
      servings: 2
    },
    {
      recipeId: '2',
      name: 'Simple Tomato Rice',
      ingredients: ['Rice', 'Tomatoes', 'Olive Oil'],
      instructions: [
        'Cook rice according to package instructions',
        'Heat olive oil in a pan',
        'Sauté diced tomatoes until soft',
        'Mix tomatoes with cooked rice',
        'Season with salt and pepper'
      ],
      prepTime: 10,
      cookTime: 20,
      dietaryTags: ['vegetarian', 'vegan'],
      difficulty: 'easy',
      servings: 2
    }
  ],
  shoppingLists: [
    {
      listId: '1',
      userId: '1',
      name: 'Weekly Groceries',
      itemsNeeded: [
        { name: 'Milk', quantity: '1 gallon', checked: false },
        { name: 'Bread', quantity: '1 loaf', checked: false },
        { name: 'Eggs', quantity: '12 count', checked: false }
      ],
      creationDate: '2024-01-22',
      status: 'active'
    }
  ],
  currentView: 'dashboard',
  notifications: []
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, currentView: action.payload }
    
    case 'ADD_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: [...state.pantryItems, action.payload]
      }
    
    case 'UPDATE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.map(item =>
          item.itemId === action.payload.itemId ? action.payload : item
        )
      }
    
    case 'DELETE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.filter(item => item.itemId !== action.payload)
      }
    
    case 'ADD_SHOPPING_LIST_ITEM':
      return {
        ...state,
        shoppingLists: state.shoppingLists.map(list =>
          list.listId === action.payload.listId
            ? {
                ...list,
                itemsNeeded: [...list.itemsNeeded, action.payload.item]
              }
            : list
        )
      }
    
    case 'TOGGLE_SHOPPING_LIST_ITEM':
      return {
        ...state,
        shoppingLists: state.shoppingLists.map(list =>
          list.listId === action.payload.listId
            ? {
                ...list,
                itemsNeeded: list.itemsNeeded.map((item, index) =>
                  index === action.payload.itemIndex
                    ? { ...item, checked: !item.checked }
                    : item
                )
              }
            : list
        )
      }
    
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [...state.notifications, action.payload]
      }
    
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(notif => notif.id !== action.payload)
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Check for expiring items and create notifications
  useEffect(() => {
    const checkExpiringItems = () => {
      const today = new Date()
      const threeDaysFromNow = addDays(today, 3)
      
      state.pantryItems.forEach(item => {
        const expirationDate = parseISO(item.expirationDate)
        const isExpiringSoon = isAfter(expirationDate, today) && isBefore(expirationDate, threeDaysFromNow)
        const isExpired = isBefore(expirationDate, today)
        
        const existingNotification = state.notifications.find(notif => 
          notif.itemId === item.itemId
        )
        
        if ((isExpiringSoon || isExpired) && !existingNotification) {
          dispatch({
            type: 'ADD_NOTIFICATION',
            payload: {
              id: `notif-${item.itemId}-${Date.now()}`,
              itemId: item.itemId,
              type: isExpired ? 'expired' : 'expiring',
              message: isExpired 
                ? `${item.name} has expired`
                : `${item.name} expires soon`,
              createdAt: new Date().toISOString()
            }
          })
        }
      })
    }

    checkExpiringItems()
  }, [state.pantryItems, state.notifications])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}