import { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { products, categories, filterProducts, sortProducts } from '../data/products';
import StarRating from '../components/StarRating';
import './Home.css';

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    if (category) setSelectedCategory(category);
    if (search) setSearchQuery(search);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    const filtered = filterProducts({
      category: selectedCategory,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      minRating: minRating,
      searchQuery: searchQuery
    });
    return sortProducts(filtered, sortBy);
  }, [selectedCategory, priceRange, minRating, sortBy, searchQuery]);

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    if (categoryId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryId);
    }
    setSearchParams(searchParams);
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const query = e.target.search.value.trim();
    if (query) {
      setSearchQuery(query);
      searchParams.set('search', query);
      setSearchParams(searchParams);
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find your perfect piece</h1>
          <p>Discover high-quality furniture for every room in your home.</p>
          <form className="hero-search" onSubmit={handleHeroSearch}>
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text" name="search" placeholder="Search sofas, chairs, tables..." defaultValue={searchQuery} />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>
      </section>

      <div className="container">
        <div className="shop-layout">
          {/* Sidebar */}
          <aside className={`shop-sidebar ${showFilters ? 'mobile-open' : ''}`}>
            <div className="filter-section">
              <h3>Categories</h3>
              <p className="filter-subtitle">Refine your search</p>
              <ul className="category-list">
                {categories.map(cat => (
                  <li key={cat.id}>
                    <button className={`category-btn ${selectedCategory === cat.id ? 'active' : ''}`} onClick={() => handleCategoryChange(cat.id)}>
                      {cat.name}
                      {selectedCategory === cat.id && <span className="category-arrow">›</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="filter-section">
              <h3>Price Range</h3>
              <div className="price-slider">
                <input type="range" min="0" max="1500" value={priceRange[1]} onChange={(e) => setPriceRange([0, parseInt(e.target.value)])} className="range-input" />
                <div className="price-labels">
                  <span>$0</span>
                  <span>${priceRange[1].toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="filter-section">
              <h3>Rating</h3>
              <label className="rating-filter">
                <input type="checkbox" checked={minRating >= 4} onChange={(e) => setMinRating(e.target.checked ? 4 : 0)} />
                <StarRating rating={4} size="sm" />
                <span>& Up</span>
              </label>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="shop-main">
            <div className="shop-header">
              <div className="shop-count">
                <button className="filter-toggle btn btn-outline btn-sm" onClick={() => setShowFilters(!showFilters)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                    <path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6M9 8h6M17 16h6"/>
                  </svg>
                  Filters
                </button>
                <span>Showing <strong>{filteredProducts.length}</strong> of {products.length} products</span>
              </div>
              <div className="shop-sort">
                <label>Sort by:</label>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="form-select">
                  <option value="popular">Most Popular</option>
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest</option>
                </select>
              </div>
            </div>

            <div className="product-grid">
              {filteredProducts.map(product => (
                <Link to={`/product/${product.id}`} key={product.id} className="product-card hover-lift">
                  <div className="product-image-wrapper">
                    <img src={product.images[0]} alt={product.name} className="product-image" loading="lazy" />
                    {product.onSale && <span className="sale-badge">Sale</span>}
                    {product.isBestSeller && <span className="bestseller-badge">Best Seller</span>}
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <div className="product-rating">
                      <StarRating rating={product.rating} size="sm" />
                      <span className="review-count">({product.reviewCount})</span>
                    </div>
                    <div className="product-price">
                      <span className="current-price">${(product.salePrice ? product.price : product.price).toFixed(2)}</span>
                      {product.salePrice && <span className="original-price">${product.salePrice.toFixed(2)}</span>}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="no-results">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;
