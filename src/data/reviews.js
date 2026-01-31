// Mock reviews data
export const reviews = [
  { id: 1, productId: 1, userId: 'user1', userName: 'Sarah J.', userAvatar: 'https://i.pravatar.cc/100?img=1', rating: 5, title: 'Absolutely love the color!', content: 'Matches my living room perfectly. The velvet feels very premium and soft to the touch.', date: '2024-01-15', verified: true, helpful: 12 },
  { id: 2, productId: 1, userId: 'user2', userName: 'Mike T.', userAvatar: 'https://i.pravatar.cc/100?img=2', rating: 4, title: 'Great quality, slow delivery', content: 'Delivery was slightly delayed, but the quality is top-notch.', date: '2024-01-08', verified: true, helpful: 4 },
  { id: 3, productId: 1, userId: 'user3', userName: 'Elena R.', userAvatar: 'https://i.pravatar.cc/100?img=3', rating: 5, title: 'Perfect for small apartments', content: 'Fits perfectly in my studio. The color is exactly as shown.', date: '2024-01-02', verified: true, helpful: 8 },
  { id: 4, productId: 7, userId: 'user4', userName: 'James K.', userAvatar: 'https://i.pravatar.cc/100?img=4', rating: 5, title: 'Best sofa I\'ve ever owned', content: 'The Scandinavian design is stunning. Worth every penny!', date: '2024-01-20', verified: true, helpful: 15 },
  { id: 5, productId: 7, userId: 'user5', userName: 'Linda M.', userAvatar: 'https://i.pravatar.cc/100?img=5', rating: 4, title: 'Beautiful but expensive', content: 'The quality justifies the price. Emerald green is gorgeous.', date: '2024-01-18', verified: true, helpful: 6 },
  { id: 6, productId: 2, userId: 'user6', userName: 'David W.', userAvatar: 'https://i.pravatar.cc/100?img=6', rating: 5, title: 'Sturdy and stylish', content: 'Built to last. Oak finish matches our dining table perfectly.', date: '2024-01-12', verified: true, helpful: 9 }
];

export const getReviewsByProductId = (productId) => reviews.filter(r => r.productId === parseInt(productId));

export const getRatingDistribution = (productId) => {
  const productReviews = getReviewsByProductId(productId);
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  productReviews.forEach(r => distribution[r.rating]++);
  const total = productReviews.length;
  return Object.entries(distribution).map(([rating, count]) => ({
    rating: parseInt(rating), count, percentage: total > 0 ? Math.round((count / total) * 100) : 0
  })).reverse();
};

export const getAverageRating = (productId) => {
  const productReviews = getReviewsByProductId(productId);
  if (productReviews.length === 0) return 0;
  return (productReviews.reduce((acc, r) => acc + r.rating, 0) / productReviews.length).toFixed(1);
};

export const addReview = (review) => {
  const stored = JSON.parse(localStorage.getItem('userReviews') || '[]');
  const newReview = { ...review, id: Date.now(), date: new Date().toISOString().split('T')[0], verified: true, helpful: 0 };
  stored.push(newReview);
  localStorage.setItem('userReviews', JSON.stringify(stored));
  return newReview;
};

export const getAllReviews = (productId) => {
  const stored = JSON.parse(localStorage.getItem('userReviews') || '[]');
  return [...getReviewsByProductId(productId), ...stored.filter(r => r.productId === parseInt(productId))];
};
