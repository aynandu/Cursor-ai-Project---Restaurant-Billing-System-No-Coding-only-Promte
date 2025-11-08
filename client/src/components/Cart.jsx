import React, { useState } from 'react';
import { useReactToPrint } from 'react-to-print';
import { addOrder, clearCart as clearCartStorage } from '../utils/localStorage';
import { generateQRCode } from '../utils/qrCode';

const Cart = ({ cart, onUpdateQuantity, onRemove, onClear, onClose, isMobile = false }) => {
  const [showQR, setShowQR] = useState(false);
  const [qrData, setQrData] = useState(null);
  const [orderId, setOrderId] = useState(null);
  const billRef = React.useRef();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayNow = () => {
    if (cart.length === 0) return;

    // Create order
    const newOrderId = Date.now().toString();
    const order = {
      id: newOrderId,
      items: cart,
      total: total,
      date: new Date().toISOString(),
      status: 'completed'
    };

    // Save order to localStorage
    addOrder(order);

    // Generate QR code with order total and text
    const qrCodeUrl = generateQRCode(total, newOrderId);

    setQrData(qrCodeUrl);
    setOrderId(newOrderId);
    setShowQR(true);
  };

  const handlePrint = useReactToPrint({
    content: () => billRef.current,
  });

  const handlePaymentComplete = () => {
    setShowQR(false);
    onClear();
    clearCartStorage();
    setOrderId(null);
    setQrData(null);
    if (onClose) onClose();
  };

  return (
    <div className={`bg-white ${isMobile ? 'rounded-t-3xl' : 'rounded-lg shadow-lg'} ${isMobile ? 'p-4' : 'p-6'} ${!isMobile ? 'sticky top-24' : ''}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">Cart</h2>
        {isMobile && onClose && (
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg">Your cart is empty</p>
          <p className="text-sm mt-2">Click on menu items to add them here</p>
        </div>
      ) : (
        <>
          <div className={`space-y-3 mb-4 ${isMobile ? 'max-h-60' : 'max-h-96'} overflow-y-auto`}>
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1 min-w-0 mr-2">
                  <h4 className="font-semibold text-gray-800 text-sm md:text-base truncate">{item.name}</h4>
                  <p className="text-xs md:text-sm text-gray-600">₹{item.price} × {item.quantity}</p>
                </div>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                    className="bg-gray-200 active:bg-gray-300 text-gray-700 w-8 h-8 md:w-8 md:h-8 rounded-full font-bold text-lg touch-manipulation"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-semibold text-sm md:text-base">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    className="bg-gray-200 active:bg-gray-300 text-gray-700 w-8 h-8 md:w-8 md:h-8 rounded-full font-bold text-lg touch-manipulation"
                  >
                    +
                  </button>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="ml-2 text-red-600 active:text-red-800 text-lg md:text-xl touch-manipulation"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 mb-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-bold text-gray-800">Total:</span>
              <span className="text-2xl font-bold text-orange-600">₹{total.toFixed(2)}</span>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={handlePayNow}
              className="w-full bg-green-600 active:bg-green-700 text-white font-semibold py-3 md:py-3 px-4 rounded-lg transition-colors touch-manipulation text-base md:text-base"
            >
              Pay Now
            </button>
            <button
              onClick={handlePrint}
              className="w-full bg-blue-600 active:bg-blue-700 text-white font-semibold py-3 md:py-3 px-4 rounded-lg transition-colors touch-manipulation text-base md:text-base"
            >
              Print Bill
            </button>
            <button
              onClick={onClear}
              className="w-full bg-red-600 active:bg-red-700 text-white font-semibold py-3 md:py-3 px-4 rounded-lg transition-colors touch-manipulation text-base md:text-base"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-lg md:rounded-lg p-6 md:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl md:text-2xl font-bold mb-4 text-center">Scan to Pay</h3>
            <div className="flex justify-center mb-4">
              {qrData && (
                <div className="bg-white p-3 md:p-4 rounded-lg border-2 border-gray-200">
                  <img src={qrData} alt="QR Code" className="w-40 h-40 md:w-48 md:h-48" />
                </div>
              )}
            </div>
            <div className="text-center mb-4 space-y-1">
              <p className="text-sm md:text-base text-gray-700 font-semibold">Order ID: {orderId?.substring(0, 8)}...</p>
              <p className="text-base md:text-lg text-gray-600">Amount: ₹{total.toFixed(2)}</p>
              <p className="text-xs md:text-sm text-gray-500">QR contains: Order ID, Amount & Date</p>
            </div>
            <button
              onClick={handlePaymentComplete}
              className="w-full bg-orange-600 active:bg-orange-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors touch-manipulation text-base md:text-base"
            >
              Payment Complete
            </button>
          </div>
        </div>
      )}

      {/* Print Bill (Hidden) */}
      <div ref={billRef} className="hidden">
        <div className="p-8 max-w-md mx-auto">
          <h2 className="text-3xl font-bold text-center mb-4">Restaurant Bill</h2>
          <div className="border-b mb-4 pb-2">
            <p className="text-sm text-gray-600">Order ID: {orderId || 'N/A'}</p>
            <p className="text-sm text-gray-600">Date: {new Date().toLocaleString()}</p>
          </div>
          <div className="mb-4">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between mb-2">
                <span>{item.name} × {item.quantity}</span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4">
            <div className="flex justify-between text-xl font-bold">
              <span>Total:</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
          <p className="text-center text-sm text-gray-500 mt-8">Thank you for your visit!</p>
        </div>
      </div>
    </div>
  );
};

export default Cart;

