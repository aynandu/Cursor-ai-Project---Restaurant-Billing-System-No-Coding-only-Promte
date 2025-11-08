import React, { useState, useEffect } from 'react';
import Menu from './components/Menu';
import Cart from './components/Cart';
import MenuManagement from './components/MenuManagement';
import SalesReport from './components/SalesReport';
import { getCart, saveCart } from './utils/localStorage';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('menu');
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = getCart();
    if (savedCart.length > 0) {
      setCart(savedCart);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cart.length >= 0) {
      saveCart(cart);
    }
  }, [cart]);

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 pb-20 md:pb-8">
      <header className="bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 md:py-6">
          <h1 className="text-2xl md:text-4xl font-bold text-center">🍽️ Restaurant Billing System</h1>
        </div>
      </header>

      {/* Desktop Navigation */}
      <nav className="hidden md:block bg-white shadow-md sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4 py-4">
            <button
              onClick={() => setActiveTab('menu')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'menu'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => setActiveTab('manage')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'manage'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Manage Menu
            </button>
            <button
              onClick={() => setActiveTab('sales')}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeTab === 'sales'
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Sales Report
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-40">
        <div className="flex justify-around items-center py-2">
          <button
            onClick={() => setActiveTab('menu')}
            className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg transition-all ${
              activeTab === 'menu'
                ? 'text-orange-600'
                : 'text-gray-600'
            }`}
          >
            <span className="text-2xl mb-1">🍽️</span>
            <span className="text-xs font-semibold">Menu</span>
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg transition-all ${
              activeTab === 'manage'
                ? 'text-orange-600'
                : 'text-gray-600'
            }`}
          >
            <span className="text-2xl mb-1">⚙️</span>
            <span className="text-xs font-semibold">Manage</span>
          </button>
          <button
            onClick={() => setActiveTab('sales')}
            className={`flex flex-col items-center justify-center px-4 py-2 rounded-lg transition-all ${
              activeTab === 'sales'
                ? 'text-orange-600'
                : 'text-gray-600'
            }`}
          >
            <span className="text-2xl mb-1">📊</span>
            <span className="text-xs font-semibold">Sales</span>
          </button>
        </div>
      </nav>

      <main className="container mx-auto px-3 md:px-4 py-4 md:py-8">
        {activeTab === 'menu' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
            <div className="lg:col-span-2">
              <Menu onAddToCart={addToCart} />
            </div>
            {/* Desktop Cart */}
            <div className="hidden lg:block lg:col-span-1">
              <Cart
                cart={cart}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
                onClear={clearCart}
              />
            </div>
          </div>
        )}
        {activeTab === 'manage' && <MenuManagement />}
        {activeTab === 'sales' && <SalesReport />}
      </main>

      {/* Mobile Floating Cart Button */}
      {activeTab === 'menu' && (
        <button
          onClick={() => setShowCart(true)}
          className="lg:hidden fixed bottom-20 right-4 bg-orange-600 hover:bg-orange-700 text-white rounded-full p-4 shadow-2xl z-30 flex items-center justify-center"
        >
          <span className="text-2xl">🛒</span>
          {cartItemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
              {cartItemCount}
            </span>
          )}
        </button>
      )}

      {/* Mobile Cart Drawer */}
      {showCart && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50" onClick={() => setShowCart(false)}>
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl max-h-[85vh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-center py-3 border-b">
              <div className="w-12 h-1 bg-gray-300 rounded-full"></div>
            </div>
            <div className="overflow-y-auto max-h-[calc(85vh-60px)]">
              <Cart
                cart={cart}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
                onClear={() => {
                  clearCart();
                  setShowCart(false);
                }}
                onClose={() => setShowCart(false)}
                isMobile={true}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

