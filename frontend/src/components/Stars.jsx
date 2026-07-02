import { Star } from 'lucide-react'

// Estrellas de valoración; interactivas si llega onRate
export function Stars({ value = 0, size = 15, onRate }) {
  return (
    <span className="stars">
      {[1, 2, 3, 4, 5].map(n => (
        <Star
          key={n}
          size={size}
          fill={n <= Math.round(value) ? 'currentColor' : 'none'}
          className={n <= Math.round(value) ? '' : 'off'}
          style={onRate ? { cursor: 'pointer' } : undefined}
          onClick={onRate ? () => onRate(n) : undefined}
        />
      ))}
    </span>
  )
}

export default Stars
