import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { orders as mockOrders, formatOrderDate, getStatusBadge } from '../data/orders';
import { generateReceipt } from '../utils/receiptGenerator';
import './OrderHistory.css';

const OrderHistory = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('30');

  useEffect(() => {
    // Combine mock orders with localStorage orders
    const storedOrders = JSON.parse(localStorage.getItem('furniHome_orders') || '[]');
    const userMockOrders = mockOrders.filter(o => o.userId === user?.id);
    const allOrders = [...userMockOrders, ...storedOrders.filter(o => o.userId === user?.id)];
    setOrders(allOrders);
  }, [user]);

  const filteredOrders = orders.filter(order => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesId = order.id.toLowerCase().includes(query);
      const matchesItem = order.items.some(i => i.name.toLowerCase().includes(query));
      if (!matchesId && !matchesItem) return false;
    }
    return true;
  });

  const handleDownloadReceipt = (order) => {
    generateReceipt({
      orderId: order.id,
      date: formatOrderDate(order.date),
      items: order.items.map(i => ({ name: i.name, quantity: i.quantity, price: i.price })),
      subtotal: order.subtotal,
      shipping: order.shipping,
      tax: order.tax,
      total: order.total,
      shippingAddress: order.shippingAddress
    });
  };

  return (
    <div className="orders-page">
      <div className="container">
        <div className="orders-layout">
          {/* Sidebar */}
          <aside className="profile-sidebar">
            <div className="profile-header">
              <img src={user?.avatar} alt={user?.firstName} className="profile-avatar" />
              <h3>{user?.firstName} {user?.lastName}</h3>
              <p>Member since {user?.memberSince}</p>
            </div>
            <nav className="profile-nav">
              <a href="#" className="nav-item">👤 Profile</a>
              <a href="#" className="nav-item active">📦 Order History</a>
              <a href="#" className="nav-item">📍 Address Book</a>
              <a href="#" className="nav-item">💳 Payment Methods</a>
              <a href="#" className="nav-item">⚙️ Settings</a>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="orders-main">
            <h1>Order History</h1>
            <p className="orders-subtitle">Track current orders, download receipts, and review your purchases.</p>

            <div className="orders-filters">
              <div className="search-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                <input type="text" placeholder="Search by Order ID or Item" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
              <div className="date-filter">
                <span className="calendar-icon">📅</span>
                <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="form-select">
                  <option value="30">Last 30 days</option>
                  <option value="90">Last 3 months</option>
                  <option value="365">Last year</option>
                  <option value="all">All time</option>
                </select>
              </div>
            </div>

            <div className="orders-list">
              {filteredOrders.map(order => {
                const status = getStatusBadge(order.status);
                return (
                  <div key={order.id} className="order-card">
                    <div className="order-header">
                      <div className="order-meta">
                        <div><span className="meta-label">ORDER PLACED</span><span className="meta-value">{formatOrderDate(order.date)}</span></div>
                        <div><span className="meta-label">TOTAL AMOUNT</span><span className="meta-value">${order.total.toFixed(2)}</span></div>
                        <div><span className="meta-label">ORDER #</span><span className="meta-value order-id">{order.id}</span></div>
                      </div>
                      <div className={`order-status ${status.className}`}>
                        {order.status === 'delivered' && '✓ '}
                        {order.status === 'shipped' && '🚚 '}
                        {status.label}
                        {order.deliveryDate && ` ${formatOrderDate(order.deliveryDate).split(',')[0]}`}
                        {order.estimatedDelivery && ` - Arriving ${order.estimatedDelivery}`}
                      </div>
                    </div>

                    <div className="order-items">
                      {order.items.map((item, i) => (
                        <div key={i} className="order-item">
                          <img src={item.image} alt={item.name} className="item-image" />
                          <div className="item-details">
                            <h4>{item.name}</h4>
                            <p className="item-variant">{item.color || item.material || item.size}</p>
                            <p className="item-qty">Qty: {item.quantity}</p>
                            <div className="item-actions">
                              {order.status === 'delivered' && !item.reviewed && (
                                <button className="btn btn-primary btn-sm" onClick={() => navigate(`/product/${item.productId}`)}>Leave a Review</button>
                              )}
                              {order.status === 'shipped' && item.trackingUrl && (
                                <a href={item.trackingUrl} className="btn btn-primary btn-sm">Track Package</a>
                              )}
                              <button className="btn btn-outline btn-sm" onClick={() => navigate(`/checkout/${item.productId}`)}>Buy Again</button>
                              {item.reviewed && <span className="reviewed-badge">✓ Reviewed</span>}
                            </div>
                          </div>
                          <span className="item-price">${item.price.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    <div className="order-footer">
                      <button className="btn-link" onClick={() => handleDownloadReceipt(order)}>📄 Download Receipt (PDF)</button>
                      <button className="btn-link">View Order Details</button>
                    </div>
                  </div>
                );
              })}

              {filteredOrders.length === 0 && (
                <div className="empty-orders">
                  <p>No orders found</p>
                  <Link to="/" className="btn btn-primary">Start Shopping</Link>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default OrderHistory;
