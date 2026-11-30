import { Star } from 'lucide-react';

export default function Rating({ value, reviews, size = 14 }) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-muted">
      <Star size={size} className="fill-accent text-accent" aria-hidden="true" />
      <span className="font-medium text-ink">{value.toFixed(1)}</span>
      {reviews != null && <span>({reviews})</span>}
      <span className="sr-only">out of 5 stars</span>
    </div>
  );
}
