import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';
import { getProductById } from '../data/products';
import { useAuth } from '../contexts/AuthContext';
import { generateReceipt } from '../utils/receiptGenerator';
import './Checkout.css';

const Checkout = () => {
  const { productId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [quantity] = useState(location.state?.quantity || 1);
  const [shippingData, setShippingData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    phone: '',
    saveAddress: true
  });
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState('');

  useEffect(() => {
    const p = getProductById(productId);
    if (p) setProduct(p);
    else navigate('/');
  }, [productId, navigate]);

  if (!product) return <div className="container py-4"><div className="loader"></div></div>;

  const subtotal = product.price * quantity;
  const shipping = subtotal > 500 ? 0 : 50;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setShippingData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handlePaymentSuccess = (details) => {
    const newOrderId = `${400 + Math.floor(Math.random() * 100)}-${Math.floor(Math.random() * 9000) + 1000}`;
    setOrderId(newOrderId);
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('furniHome_orders') || '[]');
    orders.push({
      id: newOrderId,
      userId: user.id,
      date: new Date().toISOString().split('T')[0],
      status: 'processing',
      total, subtotal, shipping, tax,
      shippingAddress: shippingData,
      items: [{ productId: product.id, name: product.name, quantity, price: product.price, image: product.images[0] }],
      paypalId: details.id
    });
    localStorage.setItem('furniHome_orders', JSON.stringify(orders));
    setOrderComplete(true);
  };

  const handleDownloadReceipt = () => {
    generateReceipt({
      orderId,
      date: new Date().toLocaleDateString(),
      items: [{ name: product.name, quantity, price: product.price }],
      subtotal, shipping, tax, total,
      shippingAddress: shippingData
    });
  };

  if (orderComplete) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="order-success">
            <div className="success-icon">✓</div>
            <h1>Order Confirmed!</h1>
            <p>Thank you for your purchase. Order #{orderId}</p>
            <div className="success-actions">
              <button className="btn btn-primary" onClick={handleDownloadReceipt}>Download Receipt (PDF)</button>
              <button className="btn btn-outline" onClick={() => navigate('/orders')}>View Order History</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <PayPalScriptProvider options={{ clientId: 'sb', currency: 'USD' }}>
      <div className="checkout-page">
        <header className="checkout-header">
          <div className="container flex justify-between items-center">
            <span className="checkout-logo">🛋️ FurnitureStore</span>
            <span className="secure-badge">🔒 Secure Checkout</span>
          </div>
        </header>

        <div className="container">
          <h1>Checkout</h1>
          <p className="checkout-subtitle">Complete your purchase securely.</p>

          <div className="checkout-layout">
            <div className="checkout-main">
              {/* Item Details */}
              <section className="checkout-card">
                <h2><span className="card-icon">📦</span> Item Details</h2>
                <div className="item-row">
                  <img src={product.images[0]} alt={product.name} className="item-image" />
                  <div className="item-info">
                    <h3>{product.name}</h3>
                    <p className="item-sku">Stock ID: #{product.sku}</p>
                    <p className="item-price">${product.price.toFixed(2)} <span className="item-qty">Qty: {quantity}</span></p>
                  </div>
                </div>
              </section>

              {/* Shipping Form */}
              <section className="checkout-card">
                <h2><span className="card-icon">📍</span> Shipping Information</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">First Name</label>
                    <input type="text" name="firstName" className="form-input" value={shippingData.firstName} onChange={handleInputChange} placeholder="Jane" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last Name</label>
                    <input type="text" name="lastName" className="form-input" value={shippingData.lastName} onChange={handleInputChange} placeholder="Doe" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input type="text" name="address" className="form-input" value={shippingData.address} onChange={handleInputChange} placeholder="123 Furniture Lane" required />
                </div>
                <div className="form-row form-row-3">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input type="text" name="city" className="form-input" value={shippingData.city} onChange={handleInputChange} placeholder="New York" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <select name="state" className="form-select" value={shippingData.state} onChange={handleInputChange} required>
                      <option value="">Select State</option>
                      <option value="NY">New York</option>
                      <option value="CA">California</option>
                      <option value="TX">Texas</option>
                      <option value="WA">Washington</option>
                      <option value="FL">Florida</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">ZIP Code</label>
                    <input type="text" name="zipCode" className="form-input" value={shippingData.zipCode} onChange={handleInputChange} placeholder="10001" required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input type="tel" name="phone" className="form-input" value={shippingData.phone} onChange={handleInputChange} placeholder="(555) 555-0123" />
                </div>
                <label className="form-checkbox">
                  <input type="checkbox" name="saveAddress" checked={shippingData.saveAddress} onChange={handleInputChange} />
                  <span>Save this address for future purchases</span>
                </label>
              </section>

              {/* Payment */}
              <section className="checkout-card">
                <h2><span className="card-icon">💳</span> Payment</h2>
                <div className="test-mode-banner">
                  <span className="warning-icon">⚠️</span>
                  <div>
                    <strong>Test Mode Enabled</strong>
                    <p>This is a sandbox environment. No real charges will be made. Please use a sandbox test account.</p>
                  </div>
                </div>
                <div className="paypal-container">
                  <p className="express-checkout">Express Checkout</p>
                  <PayPalButtons
                    style={{ layout: 'horizontal', color: 'gold', shape: 'pill', label: 'pay' }}
                    createOrder={(data, actions) => actions.order.create({
                      purchase_units: [{ amount: { value: total.toFixed(2) } }]
                    })}
                    onApprove={(data, actions) => actions.order.capture().then(handlePaymentSuccess)}
                    onError={(err) => console.error('PayPal Error:', err)}
                  />
                  <div className="payment-icons">
                    <span>🔒</span><span>♥</span><span>💵</span>
                  </div>
                </div>
              </section>
            </div>

            {/* Order Summary Sidebar */}
            <aside className="order-summary">
              <h2>Order Summary</h2>
              <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
              <div className="summary-row"><span>Estimated Tax</span><span>${tax.toFixed(2)}</span></div>
              <div className="summary-divider"></div>
              <div className="summary-row summary-total"><span>Total</span><span>${total.toFixed(2)}</span></div>
              
              <div className="help-box">
                <span className="help-icon">❓</span>
                <div>
                  <strong>Need help?</strong>
                  <p>Call us at <a href="tel:1-800-FURNITURE">1-800-FURNITURE</a></p>
                </div>
              </div>
              <p className="terms-text">By proceeding with the payment, you agree to FurnitureStore's <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.</p>
            </aside>
          </div>
        </div>

        <footer className="checkout-footer">
          <p>© 2024 FurnitureStore Inc. All rights reserved.</p>
        </footer>
      </div>
    </PayPalScriptProvider>
  );
};

export default Checkout;
