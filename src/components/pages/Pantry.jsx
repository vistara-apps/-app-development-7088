import React, { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Plus, Search, Filter, Calendar, MapPin, Trash2 } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import AddItemModal from '../modals/AddItemModal'

function Pantry() {
  const { state, dispatch } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)

  const categories = ['all', 'vegetables', 'meat', 'grains', 'oils', 'dairy', 'fruits', 'snacks']

  const filteredItems = state.pantryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory
    return matchesSearch && matchesCategory
  })

  const handleDeleteItem = (itemId) => {
    dispatch({ type: 'DELETE_PANTRY_ITEM', payload: itemId })
  }

  const getExpirationStatus = (expirationDate) => {
    const date = parseISO(expirationDate)
    const now = new Date()
    const threeDaysFromNow = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000)

    if (date < now) return 'expired'
    if (date <= threeDaysFromNow) return 'expiring'
    return 'fresh'
  }

  const getExpirationClass = (status) => {
    switch (status) {
      case 'expired': return 'text-red-600 bg-red-50 border-red-200'
      case 'expiring': return 'text-yellow-600 bg-yellow-50 border-yellow-200'
      default: return 'text-green-600 bg-green-50 border-green-200'
    }
  }

  return (
    <div className="py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-3xl font-bold text-text-primary">Pantry</h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary mt-4 sm:mt-0 flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Item
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
              <input
                type="text"
                placeholder="Search items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-text-secondary" />
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="border border-border rounded-md px-3 py-2 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map(item => {
          const expirationStatus = getExpirationStatus(item.expirationDate)
          
          return (
            <div key={item.itemId} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-text-primary text-lg">{item.name}</h3>
                  <p className="text-text-secondary">{item.quantity}</p>
                </div>
                <button
                  onClick={() => handleDeleteItem(item.itemId)}
                  className="text-text-secondary hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-2">
                <div className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border ${getExpirationClass(expirationStatus)}`}>
                  <Calendar className="h-3 w-3 mr-1" />
                  Expires {format(parseISO(item.expirationDate), 'MMM dd, yyyy')}
                </div>

                <div className="flex items-center text-xs text-text-secondary">
                  <MapPin className="h-3 w-3 mr-1" />
                  {item.purchaseLocation}
                </div>

                <div className="text-xs text-text-secondary">
                  Added {format(parseISO(item.addedDate), 'MMM dd, yyyy')}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No items found</h3>
          <p className="text-text-secondary mb-4">
            {searchTerm || filterCategory !== 'all'
              ? 'Try adjusting your search or filter.'
              : 'Start by adding items to your pantry.'}
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            <Plus className="h-5 w-5 mr-2" />
            Add First Item
          </button>
        </div>
      )}

      {showAddModal && (
        <AddItemModal onClose={() => setShowAddModal(false)} />
      )}
    </div>
  )
}

export default Pantry