import { Star } from 'lucide-react';

export function RatingStars({
  rating,
  size = 13,
}: {
  rating: number;
  size?: number;
}) {
  const filled = Math.round(rating);
  return (
    <span
      className="rating-stars"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 2, verticalAlign: 'middle' }}
      aria-label={`${rating} sur 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          fill={i <= filled ? '#B08D57' : 'none'}
          color={i <= filled ? '#B08D57' : '#D6C8B8'}
          strokeWidth={1.7}
        />
      ))}
    </span>
  );
}
