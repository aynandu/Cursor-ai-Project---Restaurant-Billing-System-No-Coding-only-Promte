# Restaurant Billing Website

A modern restaurant billing system with menu management, cart functionality, payment processing, and sales reporting. All data is stored in browser Local Storage - no server required!

## Features

- 🍽️ **Menu Display**: Beautiful menu with images for all items (Idly, Puttu, Poori, Coffee, Dosai, Vada, Pazhampori)
- 🛒 **Shopping Cart**: Add items to cart with quantity management
- 💳 **Payment**: Generic QR code with order total and text (no real payment integration)
- 🧾 **Bill Printing**: Print bills for orders
- 📊 **Sales Report**: Monthly sales reports with detailed analytics
- ✏️ **Menu Management**: Full CRUD operations for menu items
- 💾 **Local Storage**: All data persists in browser Local Storage

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS
- **Storage**: Browser Local Storage (no server needed!)

## Installation

1. Install dependencies:
```bash
npm run install-all
```

Or:
```bash
cd client
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```

The application will run on: http://localhost:3000

## Usage

1. **Menu Tab**: Browse menu items and click to add them to cart
2. **Cart**: 
   - Adjust quantities using +/- buttons
   - Click "Pay Now" to generate generic QR code with order total
   - Click "Print Bill" to print the order
   - Click "Clear Cart" to empty the cart
3. **Manage Menu Tab**: Add, edit, or delete menu items
4. **Sales Report Tab**: View monthly sales statistics and order details

## Data Storage

All data is stored in browser Local Storage:
- Menu items persist across sessions
- Orders are saved for sales reports
- Cart is automatically saved

## Default Menu Items

The system comes pre-loaded with:
- Idly (₹30)
- Puttu (₹40)
- Poori (₹50)
- Coffee (₹25)
- Dosai (₹60)
- Vada (₹35)
- Pazhampori (₹45)

## Mobile Support

The application is fully optimized for mobile devices:
- 📱 **Responsive Design**: Works seamlessly on phones, tablets, and desktops
- 🎯 **Touch-Friendly**: Large buttons and touch-optimized interactions
- 🛒 **Mobile Cart**: Bottom drawer cart on mobile devices
- 📊 **Mobile Navigation**: Bottom navigation bar for easy access
- 💳 **Mobile QR**: Optimized QR code display for mobile screens
- 📋 **Card View**: Sales reports use card layout on mobile

## Notes

- This is a client-side only application - no backend server required
- All data is stored in browser Local Storage
- QR codes are generated using a free public API and contain order total and text only
- No real payment integration - QR code is for display purposes only
- Fully responsive and mobile-optimized

