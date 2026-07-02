import { Link } from 'react-router-dom'
import { useI18n } from '../i18n'
import Stars from './Stars'

const EMOJIS_PORTADA = ['🌳', '🛝', '🎠', '🌲', '🏞️', '⛲']

function ParkCard({ park }) {
  const { t } = useI18n()
  const activos = Object.entries(park.elements || {}).filter(([, v]) => v).map(([k]) => k)
  const emoji = EMOJIS_PORTADA[(park.name?.length || 0) % EMOJIS_PORTADA.length]

  return (
    <Link to={`/park/${park.id}`} className="park-card">
      <div
        className="park-cover"
        style={park.photos?.main ? { backgroundImage: `url(${park.photos.main})` } : undefined}
      >
        {!park.photos?.main && emoji}
        {park.distance != null && (
          <span className="distancia">📍 {t('distance', { d: (park.distance / 1000).toFixed(1) })}</span>
        )}
      </div>
      <div className="park-body">
        <h3>{park.name}</h3>
        <span className="park-city">📍 {park.location?.city}{park.location?.country ? `, ${park.location.country}` : ''}</span>
        <div className="rating-row">
          <Stars value={park.rating?.average || 0} />
          <span>{(park.rating?.average || 0).toFixed(1)} · {park.rating?.count || 0} {t('ratings')}</span>
        </div>
        <p className="park-desc">{park.description}</p>
        <div className="park-tags">
          {activos.slice(0, 4).map(k => (
            <span key={k} className="tag">{t(`elements.${k}`)}</span>
          ))}
          {activos.length > 4 && <span className="tag">+{activos.length - 4}</span>}
        </div>
      </div>
    </Link>
  )
}

export default ParkCard
