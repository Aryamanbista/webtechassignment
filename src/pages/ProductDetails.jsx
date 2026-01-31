import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductById } from '../data/products';
import { getAllReviews, getRatingDistribution, addReview } from '../data/reviews';
import { useAuth } from '../contexts/AuthContext';
import StarRating from '../components/StarRating';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showDimensions, setShowDimensions] = useState(true);
  const [showMaterials, setShowMaterials] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', content: '' });

  useEffect(() => {
    const p = getProductById(id);
    if (p) {
      setProduct(p);
      setReviews(getAllReviews(p.id));
    }
  }, [id]);

  if (!product) return <div className="container py-4"><p>Product not found</p></div>;

  const distribution = getRatingDistribution(product.id);
  const avgRating = reviews.length > 0 ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1) : product.rating;

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/checkout/${product.id}` } });
    } else {
      navigate(`/checkout/${product.id}`, { state: { quantity, color: product.colors?.[selectedColor]?.name } });
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    const newReview = addReview({
      productId: product.id,
      userId: user.id,
      userName: `${user.firstName} ${user.lastName.charAt(0)}.`,
      userAvatar: user.avatar,
      ...reviewForm
    });
    setReviews([...reviews, newReview]);
    setShowReviewModal(false);
    setReviewForm({ rating: 5, title: '', content: '' });
  };

  return (
    <div className="product-details-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to={`/?category=${product.category}`}>{product.category}</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-main">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="main-image-wrapper">
              <img src={product.images[selectedImage]} alt={product.name} className="main-image" />
              {product.isBestSeller && <span className="badge badge-primary">BEST SELLER</span>}
            </div>
            <div className="thumbnail-list">
              {product.images.map((img, i) => (
                <button key={i} className={`thumbnail ${selectedImage === i ? 'active' : ''}`} onClick={() => setSelectedImage(i)}>
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info-panel">
            <p className="product-sku">SKU: {product.sku}</p>
            <h1>{product.name}</h1>
            
            <div className="product-rating-row">
              <StarRating rating={parseFloat(avgRating)} size="md" showValue />
              <span className="review-link">({reviews.length || product.reviewCount} reviews)</span>
            </div>

            <p className="product-description">{product.description}</p>

            <div className="product-price-section">
              <span className="price">${product.price.toFixed(2)}</span>
              {product.salePrice && (
                <>
                  <span className="original">${product.salePrice.toFixed(2)}</span>
                  <span className="savings">Save ${(product.salePrice - product.price).toFixed(0)}</span>
                </>
              )}
            </div>
            <p className="shipping-info">Free shipping included. Finance from $108/mo.</p>

            {/* Color Selector */}
            {product.colors && (
              <div className="color-section">
                <p className="color-label">Color: <strong>{product.colors[selectedColor].name}</strong></p>
                <div className="color-options">
                  {product.colors.map((color, i) => (
                    <button key={i} className={`color-swatch ${selectedColor === i ? 'active' : ''}`} style={{ backgroundColor: color.hex }} onClick={() => setSelectedColor(i)} title={color.name} />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity & Buy */}
            <div className="purchase-row">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button className="btn btn-primary btn-lg buy-btn" onClick={handleBuyNow}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 01-8 0"/>
                </svg>
                Buy Now
              </button>
            </div>

            {/* Accordions */}
            <div className="product-accordions">
              <div className="accordion">
                <button className="accordion-header" onClick={() => setShowDimensions(!showDimensions)}>
                  <span>Dimensions</span>
                  <span>{showDimensions ? '−' : '+'}</span>
                </button>
                {showDimensions && (
                  <div className="accordion-content">
                    <ul>
                      {Object.entries(product.dimensions).map(([key, val]) => (
                        <li key={key}><span>{key}:</span> {val}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div className="accordion">
                <button className="accordion-header" onClick={() => setShowMaterials(!showMaterials)}>
                  <span>Materials & Care</span>
                  <span>{showMaterials ? '−' : '+'}</span>
                </button>
                {showMaterials && (
                  <div className="accordion-content">
                    <ul>{product.materials.map((m, i) => <li key={i}>{m}</li>)}</ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="reviews-section">
          <h2>Customer Reviews</h2>
          <div className="reviews-layout">
            <div className="reviews-summary">
              <div className="summary-rating">
                <span className="big-rating">{avgRating}</span>
                <StarRating rating={parseFloat(avgRating)} size="lg" />
                <p>Based on {reviews.length || product.reviewCount} reviews</p>
              </div>
              <div className="rating-bars">
                {distribution.map(d => (
                  <div key={d.rating} className="rating-bar-row">
                    <span>{d.rating}</span>
                    <div className="bar-track"><div className="bar-fill" style={{ width: `${d.percentage}%` }} /></div>
                    <span>{d.percentage}%</span>
                  </div>
                ))}
              </div>
              {isAuthenticated && (
                <button className="btn btn-outline w-full mt-4" onClick={() => setShowReviewModal(true)}>Write a Review</button>
              )}
            </div>

            <div className="reviews-list">
              {reviews.slice(0, 5).map(review => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <img src={review.userAvatar} alt={review.userName} className="reviewer-avatar" />
                    <div>
                      <p className="reviewer-name">{review.userName}</p>
                      <p className="review-meta">{review.verified && '✓ Verified Buyer'} • {review.date}</p>
                    </div>
                    <StarRating rating={review.rating} size="sm" />
                  </div>
                  <h4>{review.title}</h4>
                  <p>{review.content}</p>
                  <div className="review-actions">
                    <button className="text-sm text-gray-500">👍 Helpful ({review.helpful})</button>
                    <button className="text-sm text-gray-500">Report</button>
                  </div>
                </div>
              ))}
              {reviews.length > 5 && (
                <button className="btn btn-outline">View all {reviews.length} reviews</button>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="modal-overlay" onClick={() => setShowReviewModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Write a Review</h3>
              <button className="close-btn" onClick={() => setShowReviewModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmitReview} className="review-form">
              <div className="form-group">
                <label>Rating</label>
                <StarRating rating={reviewForm.rating} size="xl" interactive onChange={(r) => setReviewForm({ ...reviewForm, rating: r })} />
              </div>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input type="text" className="form-input" value={reviewForm.title} onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Your Review</label>
                <textarea className="form-input" rows="4" value={reviewForm.content} onChange={(e) => setReviewForm({ ...reviewForm, content: e.target.value })} required />
              </div>
              <button type="submit" className="btn btn-primary w-full">Submit Review</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
