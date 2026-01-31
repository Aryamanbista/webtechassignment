// Mock orders data
export const orders = [
  {
    id: '402-3921',
    userId: 'demo',
    date: '2023-10-24',
    status: 'delivered',
    deliveryDate: '2023-10-28',
    total: 1250.00,
    subtotal: 1150.00,
    shipping: 50.00,
    tax: 50.00,
    shippingAddress: { firstName: 'Jane', lastName: 'Doe', address: '123 Main St', city: 'Seattle', state: 'WA', zipCode: '98101', phone: '(555) 123-4567' },
    items: [
      { productId: 11, name: 'Mid-Century Velvet Sofa', color: 'Navy Blue', quantity: 1, price: 1100.00, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200', reviewed: false },
      { productId: 12, name: 'Geometric Throw Pillow', color: 'Mustard Yellow', quantity: 2, price: 75.00, image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=200', reviewed: false }
    ]
  },
  {
    id: '402-4115',
    userId: 'demo',
    date: '2023-11-02',
    status: 'shipped',
    estimatedDelivery: 'Tomorrow',
    total: 890.00,
    subtotal: 840.00,
    shipping: 0,
    tax: 50.00,
    shippingAddress: { firstName: 'Jane', lastName: 'Doe', address: '123 Main St', city: 'Seattle', state: 'WA', zipCode: '98101', phone: '(555) 123-4567' },
    items: [
      { productId: 10, name: 'Oak Minimalist Coffee Table', material: 'Solid Oak', quantity: 1, price: 890.00, image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=200', reviewed: false, trackingUrl: '#' }
    ]
  },
  {
    id: '401-2290',
    userId: 'demo',
    date: '2023-09-15',
    status: 'delivered',
    deliveryDate: '2023-09-19',
    total: 340.00,
    subtotal: 300.00,
    shipping: 20.00,
    tax: 20.00,
    shippingAddress: { firstName: 'Jane', lastName: 'Doe', address: '123 Main St', city: 'Seattle', state: 'WA', zipCode: '98101', phone: '(555) 123-4567' },
    items: [
      { productId: 8, name: 'Brass Task Lamp', color: 'Antique Brass', quantity: 1, price: 120.00, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=200', reviewed: true },
      { productId: 9, name: 'Ceramic Planter Set', size: 'Large', quantity: 1, price: 220.00, image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=200', reviewed: true }
    ]
  }
];

export const getOrdersByUserId = (userId) => orders.filter(o => o.userId === userId);
export const getOrderById = (orderId) => orders.find(o => o.id === orderId);

export const formatOrderDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
};

export const getStatusBadge = (status) => {
  const badges = {
    delivered: { label: 'Delivered', className: 'badge-success' },
    shipped: { label: 'Shipped', className: 'badge-primary' },
    processing: { label: 'Processing', className: 'badge-warning' },
    cancelled: { label: 'Cancelled', className: 'badge-error' }
  };
  return badges[status] || badges.processing;
};
