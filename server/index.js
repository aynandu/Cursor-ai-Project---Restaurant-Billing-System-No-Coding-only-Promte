const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const DATA_DIR = path.join(__dirname, 'data');
const MENU_FILE = path.join(DATA_DIR, 'menu.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

// Ensure data directory exists
async function ensureDataDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch (error) {
    console.error('Error creating data directory:', error);
  }
}

// Initialize menu with default items
async function initializeMenu() {
  try {
    await fs.access(MENU_FILE);
  } catch {
    const defaultMenu = [
      { id: '1', name: 'Idly', price: 30, image: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400', category: 'Breakfast' },
      { id: '2', name: 'Puttu', price: 40, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400', category: 'Breakfast' },
      { id: '3', name: 'Poori', price: 50, image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400', category: 'Breakfast' },
      { id: '4', name: 'Coffee', price: 25, image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400', category: 'Beverage' },
      { id: '5', name: 'Dosai', price: 60, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400', category: 'Breakfast' },
      { id: '6', name: 'Vada', price: 35, image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400', category: 'Snack' },
      { id: '7', name: 'Pazhampori', price: 45, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400', category: 'Snack' }
    ];
    await fs.writeFile(MENU_FILE, JSON.stringify(defaultMenu, null, 2));
  }
}

// Initialize orders file
async function initializeOrders() {
  try {
    await fs.access(ORDERS_FILE);
  } catch {
    await fs.writeFile(ORDERS_FILE, JSON.stringify([], null, 2));
  }
}

// Get menu items
app.get('/api/menu', async (req, res) => {
  try {
    const data = await fs.readFile(MENU_FILE, 'utf8');
    res.json(JSON.parse(data));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch menu' });
  }
});

// Get single menu item
app.get('/api/menu/:id', async (req, res) => {
  try {
    const data = await fs.readFile(MENU_FILE, 'utf8');
    const menu = JSON.parse(data);
    const item = menu.find(m => m.id === req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch item' });
  }
});

// Create menu item
app.post('/api/menu', async (req, res) => {
  try {
    const data = await fs.readFile(MENU_FILE, 'utf8');
    const menu = JSON.parse(data);
    const newItem = {
      id: uuidv4(),
      name: req.body.name,
      price: parseFloat(req.body.price),
      image: req.body.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
      category: req.body.category || 'Other'
    };
    menu.push(newItem);
    await fs.writeFile(MENU_FILE, JSON.stringify(menu, null, 2));
    res.json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// Update menu item
app.put('/api/menu/:id', async (req, res) => {
  try {
    const data = await fs.readFile(MENU_FILE, 'utf8');
    const menu = JSON.parse(data);
    const index = menu.findIndex(m => m.id === req.params.id);
    if (index === -1) return res.status(404).json({ error: 'Item not found' });
    
    menu[index] = {
      ...menu[index],
      name: req.body.name || menu[index].name,
      price: req.body.price !== undefined ? parseFloat(req.body.price) : menu[index].price,
      image: req.body.image || menu[index].image,
      category: req.body.category || menu[index].category
    };
    
    await fs.writeFile(MENU_FILE, JSON.stringify(menu, null, 2));
    res.json(menu[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// Delete menu item
app.delete('/api/menu/:id', async (req, res) => {
  try {
    const data = await fs.readFile(MENU_FILE, 'utf8');
    const menu = JSON.parse(data);
    const filtered = menu.filter(m => m.id !== req.params.id);
    await fs.writeFile(MENU_FILE, JSON.stringify(filtered, null, 2));
    res.json({ message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

// Create order
app.post('/api/orders', async (req, res) => {
  try {
    const data = await fs.readFile(ORDERS_FILE, 'utf8');
    const orders = JSON.parse(data);
    const order = {
      id: uuidv4(),
      items: req.body.items,
      total: req.body.total,
      date: new Date().toISOString(),
      status: 'completed'
    };
    orders.push(order);
    await fs.writeFile(ORDERS_FILE, JSON.stringify(orders, null, 2));
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

// Get all orders
app.get('/api/orders', async (req, res) => {
  try {
    const data = await fs.readFile(ORDERS_FILE, 'utf8');
    const orders = JSON.parse(data);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// Get monthly sales report
app.get('/api/sales/monthly', async (req, res) => {
  try {
    const data = await fs.readFile(ORDERS_FILE, 'utf8');
    const orders = JSON.parse(data);
    const { month, year } = req.query;
    
    const filtered = orders.filter(order => {
      const orderDate = new Date(order.date);
      if (month && year) {
        return orderDate.getMonth() + 1 === parseInt(month) && 
               orderDate.getFullYear() === parseInt(year);
      }
      return true;
    });
    
    const totalSales = filtered.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = filtered.length;
    
    res.json({
      totalSales,
      totalOrders,
      orders: filtered,
      month: month || 'all',
      year: year || 'all'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sales report' });
  }
});

// Generate QR code for payment
app.post('/api/payment/qrcode', async (req, res) => {
  try {
    const { amount, orderId } = req.body;
    const paymentData = {
      amount,
      orderId,
      timestamp: new Date().toISOString()
    };
    
    const qrData = JSON.stringify(paymentData);
    const qrCode = await QRCode.toDataURL(qrData);
    
    res.json({ qrCode, paymentData });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate QR code' });
  }
});

// Initialize on startup
async function init() {
  await ensureDataDir();
  await initializeMenu();
  await initializeOrders();
  console.log('Data initialized');
}

init().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});

