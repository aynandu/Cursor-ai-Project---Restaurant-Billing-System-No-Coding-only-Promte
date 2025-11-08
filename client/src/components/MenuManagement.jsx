import React, { useState, useEffect } from 'react';
import { getMenu, addMenuItem, updateMenuItem, deleteMenuItem } from '../utils/localStorage';

const MenuManagement = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: '',
    category: 'Breakfast'
  });

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = () => {
    try {
      const menu = getMenu();
      setMenuItems(menu);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch menu:', err);
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (editingItem) {
        updateMenuItem(editingItem.id, {
          name: formData.name,
          price: parseFloat(formData.price),
          image: formData.image,
          category: formData.category
        });
      } else {
        addMenuItem({
          name: formData.name,
          price: parseFloat(formData.price),
          image: formData.image,
          category: formData.category
        });
      }
      fetchMenu();
      setShowModal(false);
      resetForm();
      // Notify other components that menu was updated
      window.dispatchEvent(new Event('menuUpdated'));
    } catch (err) {
      console.error('Failed to save item:', err);
      alert('Failed to save item');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      price: item.price.toString(),
      image: item.image,
      category: item.category
    });
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        deleteMenuItem(id);
        fetchMenu();
        // Notify other components that menu was updated
        window.dispatchEvent(new Event('menuUpdated'));
      } catch (err) {
        console.error('Failed to delete item:', err);
        alert('Failed to delete item');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      image: '',
      category: 'Breakfast'
    });
    setEditingItem(null);
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 md:mb-6 gap-3">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Manage Menu</h2>
        <button
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
          className="bg-orange-600 active:bg-orange-700 text-white font-semibold py-2.5 md:py-2 px-4 md:px-6 rounded-lg transition-colors touch-manipulation w-full sm:w-auto text-sm md:text-base"
        >
          + Add New Item
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {menuItems.map((item) => (
          <div key={item.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="relative h-40 md:h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop';
                }}
              />
            </div>
            <div className="p-3 md:p-4">
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1">{item.name}</h3>
              <p className="text-gray-600 text-xs md:text-sm mb-2">{item.category}</p>
              <p className="text-base md:text-lg font-semibold text-orange-600 mb-3 md:mb-4">₹{item.price}</p>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(item)}
                  className="flex-1 bg-blue-600 active:bg-blue-700 text-white font-semibold py-2.5 md:py-2 px-3 md:px-4 rounded-lg transition-colors touch-manipulation text-sm md:text-base"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="flex-1 bg-red-600 active:bg-red-700 text-white font-semibold py-2.5 md:py-2 px-3 md:px-4 rounded-lg transition-colors touch-manipulation text-sm md:text-base"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl md:text-2xl font-bold mb-4">
              {editingItem ? 'Edit Item' : 'Add New Item'}
            </h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 text-base"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Price</label>
                <input
                  type="number"
                  required
                  step="0.01"
                  min="0"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="w-full px-4 py-2.5 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 text-base"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Image URL</label>
                <input
                  type="url"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-4 py-2.5 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 text-base"
                  placeholder="https://images.unsplash.com/photo-..."
                />
                <p className="text-xs text-gray-500 mt-1">You can use any image URL from any website (Unsplash, Pexels, etc.)</p>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2 text-sm md:text-base">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 md:py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600 text-base"
                >
                  <option value="Breakfast">Breakfast</option>
                  <option value="Lunch">Lunch</option>
                  <option value="Dinner">Dinner</option>
                  <option value="Snack">Snack</option>
                  <option value="Beverage">Beverage</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                <button
                  type="submit"
                  className="flex-1 bg-orange-600 active:bg-orange-700 text-white font-semibold py-3 md:py-2 px-4 rounded-lg transition-colors touch-manipulation text-base"
                >
                  {editingItem ? 'Update' : 'Add'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="flex-1 bg-gray-300 active:bg-gray-400 text-gray-700 font-semibold py-3 md:py-2 px-4 rounded-lg transition-colors touch-manipulation text-base"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuManagement;

