import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { X, Camera, BarChart3 } from 'lucide-react'

function AddItemModal({ onClose }) {
  const { dispatch } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    expirationDate: '',
    purchaseLocation: '',
    category: 'vegetables'
  })

  const categories = ['vegetables', 'meat', 'grains', 'oils', 'dairy', 'fruits', 'snacks']

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.quantity.trim() || !formData.expirationDate) {
      alert('Please fill in all required fields')
      return
    }

    const newItem = {
      itemId: Date.now().toString(),
      userId: '1',
      name: formData.name.trim(),
      quantity: formData.quantity.trim(),
      expirationDate: formData.expirationDate,
      addedDate: new Date().toISOString().split('T')[0],
      purchaseLocation: formData.purchaseLocation.trim() || 'Unknown',
      category: formData.category
    }

    dispatch({ type: 'ADD_PANTRY_ITEM', payload: newItem })
    onClose()
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg shadow-modal w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text-primary">Add New Item</h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Quick Add Options */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button
              type="button"
              className="flex items-center justify-center py-3 px-4 border border-border rounded-md text-sm font-medium text-text-primary hover:bg-gray-50 transition-colors"
            >
              <Camera className="h-5 w-5 mr-2" />
              Scan Receipt
            </button>
            <button
              type="button"
              className="flex items-center justify-center py-3 px-4 border border-border rounded-md text-sm font-medium text-text-primary hover:bg-gray-50 transition-colors"
            >
              <BarChart3 className="h-5 w-5 mr-2" />
              Scan Barcode
            </button>
          </div>

          <div className="text-center text-sm text-text-secondary mb-4">
            Or add manually:
          </div>

          {/* Manual Form */}
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Item Name *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., Organic Tomatoes"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Quantity *
            </label>
            <input
              type="text"
              value={formData.quantity}
              onChange={(e) => handleInputChange('quantity', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., 5 pieces, 2 lbs, 1 bag"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Expiration Date *
            </label>
            <input
              type="date"
              value={formData.expirationDate}
              onChange={(e) => handleInputChange('expirationDate', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Purchase Location
            </label>
            <input
              type="text"
              value={formData.purchaseLocation}
              onChange={(e) => handleInputChange('purchaseLocation', e.target.value)}
              className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., Whole Foods, Kroger"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              Add Item
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddItemModal