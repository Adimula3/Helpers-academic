import Icon from './Icons';

// Row of filled stars. `value` out of 5.
export default function StarRating({ value = 5, className = 'h-4 w-4', wrap = '' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 text-gold-400 ${wrap}`} aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon
          key={i}
          name="star"
          className={`${className} ${i < Math.round(value) ? 'text-gold-400' : 'text-ink-200'}`}
        />
      ))}
    </span>
  );
}
