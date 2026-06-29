import './RatingScale.css';

export default function RatingScale({ rating = 0, onRate, maxRating = 5 }) {
  return (
    <div className="rating-scale">
      {Array.from({ length: maxRating }).map((_, index) => (
        <button
          key={index}
          className={`star ${index < rating ? 'active' : ''}`}
          onClick={() => onRate?.(index + 1)}
        >
          ★
        </button>
      ))}
    </div>
  );
}
