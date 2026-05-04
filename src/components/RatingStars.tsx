type Props = {
  rating: number;
  count?: number;
  size?: number;
};

export function RatingStars({ rating, count, size = 14 }: Props) {
  const rounded = Math.round(rating);
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex" aria-label={`Rating: ${rating.toFixed(1)} out of 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <svg
            key={n}
            width={size}
            height={size}
            viewBox="0 0 20 20"
            fill={n <= rounded ? "#f59e0b" : "#e5e7eb"}
            aria-hidden="true"
          >
            <path d="M10 1.5l2.6 5.7 6.3.6-4.7 4.3 1.4 6.2L10 15.2l-5.6 3.1 1.4-6.2L1.1 7.8l6.3-.6L10 1.5z" />
          </svg>
        ))}
      </div>
      <span className="text-sm font-medium text-stone-700">{rating.toFixed(1)}</span>
      {count !== undefined && <span className="text-sm text-stone-500">({count})</span>}
    </div>
  );
}
