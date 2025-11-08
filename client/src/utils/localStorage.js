// Local Storage utility functions

const MENU_STORAGE_KEY = 'restaurant_menu';
const ORDERS_STORAGE_KEY = 'restaurant_orders';
const CART_STORAGE_KEY = 'restaurant_cart';

// Default menu items with images from various websites
const defaultMenu = [
  { 
    id: '1', 
    name: 'Idly', 
    price: 30, 
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&h=400&fit=crop', 
    category: 'Breakfast' 
  },
  { 
    id: '2', 
    name: 'Puttu', 
    price: 40, 
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop', 
    category: 'Breakfast' 
  },
  { 
    id: '3', 
    name: 'Poori', 
    price: 50, 
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&h=400&fit=crop', 
    category: 'Breakfast' 
  },
  { 
    id: '4', 
    name: 'Coffee', 
    price: 25, 
    image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=600&h=400&fit=crop', 
    category: 'Beverage' 
  },
  { 
    id: '5', 
    name: 'Dosai', 
    price: 60, 
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop', 
    category: 'Breakfast' 
  },
  { 
    id: '6', 
    name: 'Vada', 
    price: 35, 
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop', 
    category: 'Snack' 
  },
  { 
    id: '7', 
    name: 'Pazhampori', 
    price: 45, 
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop', 
    category: 'Snack' 
  }
];

// Menu operations
export const getMenu = () => {
  try {
    const menu = localStorage.getItem(MENU_STORAGE_KEY);
    if (menu) {
      return JSON.parse(menu);
    }
    // Initialize with default menu if not exists
    localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(defaultMenu));
    return defaultMenu;
  } catch (error) {
    console.error('Error getting menu:', error);
    return defaultMenu;
  }
};

export const saveMenu = (menu) => {
  try {
    localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(menu));
    return true;
  } catch (error) {
    console.error('Error saving menu:', error);
    return false;
  }
};

export const addMenuItem = (item) => {
  const menu = getMenu();
  const newItem = {
    ...item,
    id: item.id || Date.now().toString()
  };
  menu.push(newItem);
  saveMenu(menu);
  return newItem;
};

export const updateMenuItem = (id, updates) => {
  const menu = getMenu();
  const index = menu.findIndex(item => item.id === id);
  if (index !== -1) {
    menu[index] = { ...menu[index], ...updates };
    saveMenu(menu);
    return menu[index];
  }
  return null;
};

export const deleteMenuItem = (id) => {
  const menu = getMenu();
  const filtered = menu.filter(item => item.id !== id);
  saveMenu(filtered);
  return true;
};

// Orders operations
export const getOrders = () => {
  try {
    const orders = localStorage.getItem(ORDERS_STORAGE_KEY);
    return orders ? JSON.parse(orders) : [];
  } catch (error) {
    console.error('Error getting orders:', error);
    return [];
  }
};

export const addOrder = (order) => {
  try {
    const orders = getOrders();
    const newOrder = {
      ...order,
      id: order.id || Date.now().toString(),
      date: order.date || new Date().toISOString()
    };
    orders.push(newOrder);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    return newOrder;
  } catch (error) {
    console.error('Error adding order:', error);
    return null;
  }
};

export const getMonthlySales = (month, year) => {
  const orders = getOrders();
  const filtered = orders.filter(order => {
    const orderDate = new Date(order.date);
    if (month && year) {
      return orderDate.getMonth() + 1 === month && 
             orderDate.getFullYear() === year;
    }
    return true;
  });

  const totalSales = filtered.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = filtered.length;

  return {
    totalSales,
    totalOrders,
    orders: filtered,
    month: month || 'all',
    year: year || 'all'
  };
};

// Cart operations
export const getCart = () => {
  try {
    const cart = localStorage.getItem(CART_STORAGE_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error('Error getting cart:', error);
    return [];
  }
};

export const saveCart = (cart) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    return true;
  } catch (error) {
    console.error('Error saving cart:', error);
    return false;
  }
};

export const clearCart = () => {
  try {
    localStorage.removeItem(CART_STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing cart:', error);
    return false;
  }
};

