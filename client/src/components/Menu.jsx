import React, { useState, useEffect } from 'react';
import { getMenu } from '../utils/localStorage';

const Menu = ({ onAddToCart }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMenu();
    
    // Listen for menu updates
    const handleMenuUpdate = () => {
      fetchMenu();
    };
    
    window.addEventListener('menuUpdated', handleMenuUpdate);
    
    return () => {
      window.removeEventListener('menuUpdated', handleMenuUpdate);
    };
  }, []);

  const fetchMenu = () => {
    try {
      const menu = getMenu();
      setMenuItems(menu);
      setLoading(false);
    } catch (err) {
      console.error('Failed to load menu:', err);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
        <p className="mt-4 text-gray-600">Loading menu...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-gray-800">Menu</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg shadow-lg overflow-hidden active:shadow-xl transition-shadow cursor-pointer transform active:scale-[0.98] touch-manipulation"
            onClick={() => onAddToCart(item)}
          >
            <div className="relative h-40 md:h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop';
                }}
              />
              <div className="absolute top-2 right-2 bg-orange-600 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold">
                ₹{item.price}
              </div>
            </div>
            <div className="p-3 md:p-4">
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">{item.name}</h3>
              <p className="text-gray-600 text-xs md:text-sm mb-2 md:mb-3">{item.category}</p>
              <button className="w-full bg-orange-600 active:bg-orange-700 text-white font-semibold py-2.5 md:py-2 px-4 rounded-lg transition-colors touch-manipulation text-sm md:text-base">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;

