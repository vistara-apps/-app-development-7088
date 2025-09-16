import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Plus, ShoppingCart, Check, X } from 'lucide-react'

function ShoppingLists() {
  const { state, dispatch } = useApp()
  const [newItemName, setNewItemName] = useState('')
  const [newItemQuantity, setNewItemQuantity] = useState('')

  const handleAddItem = (listId) => {
    if (!newItemName.trim() || !newItemQuantity.trim()) return

    const newItem = {
      name: newItemName.trim(),
      quantity: newItemQuantity.trim(),
      checked: false
    }

    dispatch({
      type: 'ADD_SHOPPING_LIST_ITEM',
      payload: { listId, item: newItem }
    })

    setNewItemName('')
    setNewItemQuantity('')
  }

  const handleToggleItem = (listId, itemIndex) => {
    dispatch({
      type: 'TOGGLE_SHOPPING_LIST_ITEM',
      payload: { listId, itemIndex }
    })
  }

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-text-primary">Shopping Lists</h2>
        <button className="btn-primary mt-4 sm:mt-0 flex items-center">
          <Plus className="h-5 w-5 mr-2" />
          New List
        </button>
      </div>

      {/* Shopping Lists */}
      <div className="space-y-6">
        {state.shoppingLists.map(list => {
          const checkedCount = list.itemsNeeded.filter(item => item.checked).length
          const totalCount = list.itemsNeeded.length
          const progress = totalCount > 0 ? (checkedCount / totalCount) * 100 : 0

          return (
            <div key={list.listId} className="card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-text-primary">{list.name}</h3>
                  <p className="text-sm text-text-secondary">
                    {checkedCount} of {totalCount} items completed
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <ShoppingCart className="h-5 w-5 text-text-secondary" />
                  <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
                <div
                  className="bg-accent h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {list.itemsNeeded.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-md border ${
                      item.checked ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-center flex-1">
                      <button
                        onClick={() => handleToggleItem(list.listId, index)}
                        className={`flex items-center justify-center w-6 h-6 rounded-full border-2 mr-3 transition-colors ${
                          item.checked
                            ? 'bg-accent border-accent text-white'
                            : 'border-gray-300 hover:border-accent'
                        }`}
                      >
                        {item.checked && <Check className="h-4 w-4" />}
                      </button>
                      <div className="flex-1">
                        <h4 className={`font-medium ${item.checked ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                          {item.name}
                        </h4>
                        <p className={`text-sm ${item.checked ? 'line-through text-text-secondary' : 'text-text-secondary'}`}>
                          {item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Item */}
              <div className="mt-6 pt-4 border-t border-border">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Item name"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    className="flex-1 px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <input
                    type="text"
                    placeholder="Quantity"
                    value={newItemQuantity}
                    onChange={(e) => setNewItemQuantity(e.target.value)}
                    className="sm:w-32 px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <button
                    onClick={() => handleAddItem(list.listId)}
                    className="btn-primary flex items-center justify-center"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {state.shoppingLists.length === 0 && (
        <div className="text-center py-12">
          <ShoppingCart className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No shopping lists</h3>
          <p className="text-text-secondary mb-4">
            Create your first shopping list to get started.
          </p>
          <button className="btn-primary">
            <Plus className="h-5 w-5 mr-2" />
            Create First List
          </button>
        </div>
      )}
    </div>
  )
}

export default ShoppingLists