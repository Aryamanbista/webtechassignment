import './StarRating.css';

const StarRating = ({ rating, size = 'md', showValue = false, count = null, interactive = false, onChange = null }) => {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  const handleClick = (value) => {
    if (interactive && onChange) onChange(value);
  };

  for (let i = 1; i <= 5; i++) {
    let className = 'star';
    if (i <= fullStars) className += ' filled';
    else if (i === fullStars + 1 && hasHalf) className += ' half';
    if (interactive) className += ' interactive';

    stars.push(
      <span key={i} className={className} onClick={() => handleClick(i)}>
        {i <= fullStars || (i === fullStars + 1 && hasHalf) ? '★' : '☆'}
      </span>
    );
  }

  return (
    <div className={`star-rating star-rating-${size}`}>
      <div className="stars">{stars}</div>
      {showValue && <span className="rating-value">{rating}</span>}
      {count !== null && <span className="review-count">({count} reviews)</span>}
    </div>
  );
};

export default StarRating;
