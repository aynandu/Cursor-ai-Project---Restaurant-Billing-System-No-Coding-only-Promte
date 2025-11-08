// Simple QR code generation using a public API
// This generates a generic QR code with order total and text

export const generateQRCode = (total, orderId) => {
  // Create QR code text with order information
  const qrText = `Restaurant Payment\nOrder ID: ${orderId}\nAmount: ₹${total.toFixed(2)}\nDate: ${new Date().toLocaleString()}`;
  
  // Use a free QR code API to generate the QR code
  // Using qr-server.com API (no API key needed)
  const encodedText = encodeURIComponent(qrText);
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodedText}`;
  
  return qrCodeUrl;
};

