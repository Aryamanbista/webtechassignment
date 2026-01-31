// Mock product data for FurniHome
export const products = [
  {
    id: 1,
    name: 'Modern Velvet Sofa',
    slug: 'modern-velvet-sofa',
    sku: 'FS-9921',
    category: 'sofas',
    price: 899.00,
    salePrice: null,
    rating: 4.8,
    reviewCount: 124,
    description: 'Experience ultimate comfort with our plush velvet finish. Designed with ergonomic support and a timeless aesthetic, this sofa brings a touch of modern elegance to any living space.',
    colors: [
      { name: 'Navy Blue', hex: '#1e3a5f', image: '/images/sofa-navy.jpg' },
      { name: 'Emerald Green', hex: '#047857', image: '/images/sofa-green.jpg' },
      { name: 'Charcoal', hex: '#374151', image: '/images/sofa-charcoal.jpg' },
      { name: 'Light Gray', hex: '#9ca3af', image: '/images/sofa-gray.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
      'https://images.unsplash.com/photo-1567538096621-38d2284b23ff?w=600',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600',
      'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600'
    ],
    dimensions: {
      width: '210cm',
      depth: '90cm',
      height: '85cm',
      seatHeight: '45cm'
    },
    materials: ['Velvet upholstery', 'Solid wood frame', 'High-density foam cushions', 'Metal legs with brass finish'],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 2,
    name: 'Oak Dining Chair',
    slug: 'oak-dining-chair',
    sku: 'CH-4521',
    category: 'chairs',
    price: 120.00,
    salePrice: null,
    rating: 4.5,
    reviewCount: 86,
    description: 'Crafted from solid oak, this dining chair combines durability with Scandinavian-inspired design. Perfect for modern dining rooms.',
    colors: [
      { name: 'Natural Oak', hex: '#d4a574', image: '/images/chair-oak.jpg' },
      { name: 'Walnut', hex: '#5d4037', image: '/images/chair-walnut.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?w=600',
      'https://images.unsplash.com/photo-1519947486511-46149fa0a254?w=600'
    ],
    dimensions: {
      width: '45cm',
      depth: '50cm',
      height: '80cm',
      seatHeight: '45cm'
    },
    materials: ['Solid oak wood', 'Natural oil finish', 'Woven seat (optional)'],
    inStock: true,
    isBestSeller: false
  },
  {
    id: 3,
    name: 'Minimalist Coffee Table',
    slug: 'minimalist-coffee-table',
    sku: 'TB-7832',
    category: 'tables',
    price: 350.00,
    salePrice: null,
    rating: 5.0,
    reviewCount: 42,
    description: 'A stunning centerpiece for your living room. This minimalist coffee table features a unique pedestal design crafted from solid oak.',
    colors: [
      { name: 'Natural Oak', hex: '#d4a574', image: '/images/table-oak.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600',
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600'
    ],
    dimensions: {
      width: '90cm',
      depth: '90cm',
      height: '40cm'
    },
    materials: ['Solid oak wood', 'Matte lacquer finish'],
    inStock: true,
    isBestSeller: false
  },
  {
    id: 4,
    name: 'Leather Armchair',
    slug: 'leather-armchair',
    sku: 'CH-8823',
    category: 'chairs',
    price: 450.00,
    salePrice: 520.00,
    rating: 4.7,
    reviewCount: 210,
    description: 'Premium Italian leather armchair with exceptional comfort. Features a classic design that ages beautifully over time.',
    colors: [
      { name: 'Cognac', hex: '#a0522d', image: '/images/armchair-cognac.jpg' },
      { name: 'Black', hex: '#1f2937', image: '/images/armchair-black.jpg' },
      { name: 'Tan', hex: '#d2b48c', image: '/images/armchair-tan.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1567538096621-38d2284b23ff?w=600',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600'
    ],
    dimensions: {
      width: '78cm',
      depth: '85cm',
      height: '82cm',
      seatHeight: '42cm'
    },
    materials: ['Full-grain Italian leather', 'Solid walnut frame', 'Pocket spring cushions'],
    inStock: true,
    isBestSeller: false,
    onSale: true
  },
  {
    id: 5,
    name: 'Queen Bed Frame',
    slug: 'queen-bed-frame',
    sku: 'BD-2291',
    category: 'beds',
    price: 600.00,
    salePrice: null,
    rating: 4.6,
    reviewCount: 98,
    description: 'Elegant queen-size bed frame with upholstered headboard. Creates a peaceful sanctuary for restful sleep.',
    colors: [
      { name: 'Light Gray', hex: '#9ca3af', image: '/images/bed-gray.jpg' },
      { name: 'Beige', hex: '#d4c4a8', image: '/images/bed-beige.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=600'
    ],
    dimensions: {
      width: '160cm',
      depth: '200cm',
      height: '120cm'
    },
    materials: ['Solid wood frame', 'Linen upholstery', 'Steel support slats'],
    inStock: true,
    isBestSeller: false
  },
  {
    id: 6,
    name: 'Bedside Table',
    slug: 'bedside-table',
    sku: 'TB-3321',
    category: 'tables',
    price: 90.00,
    salePrice: null,
    rating: 4.4,
    reviewCount: 55,
    description: 'Compact bedside table with drawer storage. Perfect companion for any bedroom setup.',
    colors: [
      { name: 'Natural Oak', hex: '#d4a574', image: '/images/bedside-oak.jpg' },
      { name: 'White', hex: '#ffffff', image: '/images/bedside-white.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600'
    ],
    dimensions: {
      width: '45cm',
      depth: '40cm',
      height: '55cm'
    },
    materials: ['Solid oak wood', 'Soft-close drawer mechanism'],
    inStock: true,
    isBestSeller: false
  },
  {
    id: 7,
    name: 'Scandinavian 3-Seater Velvet Sofa',
    slug: 'scandinavian-velvet-sofa',
    sku: 'SCAND-3S-V01',
    category: 'sofas',
    price: 1299.00,
    salePrice: 1599.00,
    rating: 4.5,
    reviewCount: 128,
    description: 'Experience ultimate comfort with our plush velvet finish. Designed with ergonomic support and a timeless aesthetic, this sofa brings a touch of modern elegance to any living space.',
    colors: [
      { name: 'Emerald Green', hex: '#047857', image: '/images/scand-sofa-green.jpg' },
      { name: 'Navy Blue', hex: '#1e3a5f', image: '/images/scand-sofa-navy.jpg' },
      { name: 'Charcoal', hex: '#374151', image: '/images/scand-sofa-charcoal.jpg' },
      { name: 'Light Gray', hex: '#9ca3af', image: '/images/scand-sofa-gray.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
      'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=600',
      'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600'
    ],
    dimensions: {
      width: '210cm',
      depth: '90cm',
      height: '85cm',
      seatHeight: '45cm'
    },
    materials: ['Velvet upholstery', 'Solid wood frame', 'High-density foam cushions', 'Metal legs with brass finish'],
    inStock: true,
    isBestSeller: true,
    onSale: true
  },
  {
    id: 8,
    name: 'Brass Task Lamp',
    slug: 'brass-task-lamp',
    sku: 'LM-1123',
    category: 'accessories',
    price: 120.00,
    salePrice: null,
    rating: 4.3,
    reviewCount: 67,
    description: 'Adjustable brass task lamp with a vintage-inspired design. Perfect for desks, bedside tables, or reading nooks.',
    colors: [
      { name: 'Antique Brass', hex: '#b5a642', image: '/images/lamp-brass.jpg' },
      { name: 'Matte Black', hex: '#1f2937', image: '/images/lamp-black.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600'
    ],
    dimensions: {
      width: '18cm',
      depth: '25cm',
      height: '45cm'
    },
    materials: ['Solid brass', 'Fabric cord', 'LED compatible'],
    inStock: true,
    isBestSeller: false
  },
  {
    id: 9,
    name: 'Ceramic Planter Set',
    slug: 'ceramic-planter-set',
    sku: 'PL-4456',
    category: 'accessories',
    price: 220.00,
    salePrice: null,
    rating: 4.8,
    reviewCount: 34,
    description: 'Set of 3 handcrafted ceramic planters in varying sizes. Perfect for indoor plants and succulents.',
    colors: [
      { name: 'White', hex: '#ffffff', image: '/images/planter-white.jpg' },
      { name: 'Terracotta', hex: '#e2725b', image: '/images/planter-terracotta.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600'
    ],
    dimensions: {
      small: '12cm diameter',
      medium: '18cm diameter',
      large: '24cm diameter'
    },
    materials: ['Hand-thrown ceramic', 'Drainage holes included', 'Saucers included'],
    inStock: true,
    isBestSeller: false
  },
  {
    id: 10,
    name: 'Oak Minimalist Coffee Table',
    slug: 'oak-minimalist-coffee-table',
    sku: 'TB-9987',
    category: 'tables',
    price: 890.00,
    salePrice: null,
    rating: 4.9,
    reviewCount: 156,
    description: 'Handcrafted from solid oak, this coffee table features clean lines and exceptional craftsmanship.',
    colors: [
      { name: 'Natural Oak', hex: '#d4a574', image: '/images/oak-table-natural.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600',
      'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600'
    ],
    dimensions: {
      width: '120cm',
      depth: '60cm',
      height: '42cm'
    },
    materials: ['Solid oak wood', 'Natural oil finish', 'Handcrafted joints'],
    inStock: true,
    isBestSeller: true
  },
  {
    id: 11,
    name: 'Mid-Century Velvet Sofa',
    slug: 'mid-century-velvet-sofa',
    sku: 'SF-7721',
    category: 'sofas',
    price: 1100.00,
    salePrice: null,
    rating: 4.7,
    reviewCount: 89,
    description: 'Inspired by 1960s design, this velvet sofa features tapered wooden legs and button-tufted backrest.',
    colors: [
      { name: 'Navy Blue', hex: '#1e3a5f', image: '/images/midcentury-navy.jpg' },
      { name: 'Mustard Yellow', hex: '#d4a017', image: '/images/midcentury-mustard.jpg' },
      { name: 'Olive Green', hex: '#556b2f', image: '/images/midcentury-olive.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600'
    ],
    dimensions: {
      width: '200cm',
      depth: '85cm',
      height: '78cm',
      seatHeight: '43cm'
    },
    materials: ['Velvet upholstery', 'Solid walnut legs', 'High-resilience foam', 'Sinuous spring base'],
    inStock: true,
    isBestSeller: false
  },
  {
    id: 12,
    name: 'Geometric Throw Pillow',
    slug: 'geometric-throw-pillow',
    sku: 'PW-2234',
    category: 'accessories',
    price: 75.00,
    salePrice: null,
    rating: 4.6,
    reviewCount: 112,
    description: 'Add a pop of color to your sofa with these handwoven geometric throw pillows.',
    colors: [
      { name: 'Mustard Yellow', hex: '#d4a017', image: '/images/pillow-mustard.jpg' },
      { name: 'Terracotta', hex: '#e2725b', image: '/images/pillow-terracotta.jpg' },
      { name: 'Navy Blue', hex: '#1e3a5f', image: '/images/pillow-navy.jpg' }
    ],
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600'
    ],
    dimensions: {
      size: '50cm x 50cm'
    },
    materials: ['Hand-woven cotton', 'Feather insert', 'Hidden zipper'],
    inStock: true,
    isBestSeller: false
  }
];

// Categories
export const categories = [
  { id: 'all', name: 'All Furniture', count: products.length },
  { id: 'sofas', name: 'Sofas', count: products.filter(p => p.category === 'sofas').length },
  { id: 'chairs', name: 'Chairs', count: products.filter(p => p.category === 'chairs').length },
  { id: 'tables', name: 'Tables', count: products.filter(p => p.category === 'tables').length },
  { id: 'beds', name: 'Beds', count: products.filter(p => p.category === 'beds').length },
  { id: 'accessories', name: 'Accessories', count: products.filter(p => p.category === 'accessories').length }
];

// Get product by ID
export const getProductById = (id) => {
  return products.find(p => p.id === parseInt(id));
};

// Get product by slug
export const getProductBySlug = (slug) => {
  return products.find(p => p.slug === slug);
};

// Filter products
export const filterProducts = ({ category, minPrice, maxPrice, minRating, searchQuery }) => {
  return products.filter(product => {
    // Category filter
    if (category && category !== 'all' && product.category !== category) {
      return false;
    }
    
    // Price filter
    const price = product.salePrice || product.price;
    if (minPrice !== undefined && price < minPrice) return false;
    if (maxPrice !== undefined && price > maxPrice) return false;
    
    // Rating filter
    if (minRating !== undefined && product.rating < minRating) return false;
    
    // Search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)
      );
    }
    
    return true;
  });
};

// Sort products
export const sortProducts = (products, sortBy) => {
  const sorted = [...products];
  
  switch (sortBy) {
    case 'price-low':
      return sorted.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    case 'price-high':
      return sorted.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.sort((a, b) => b.id - a.id);
    case 'popular':
    default:
      return sorted.sort((a, b) => b.reviewCount - a.reviewCount);
  }
};
