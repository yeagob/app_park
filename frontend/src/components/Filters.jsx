import { useI18n } from '../i18n'

const ELEMENTOS = ['swings', 'slides', 'sandbox', 'water_play', 'climbing_structure', 'zipline', 'seesaw', 'baby_area', 'picnic_tables']
const SERVICIOS = ['restrooms', 'parking', 'water_fountain', 'wheelchair_accessible', 'fenced', 'nearby_cafe']

// Panel de filtros por chips: elementos, servicios, nota mínima y perros.
// filtros = { elements: Set, amenities: Set, minRating, dogsAllowed }
function Filters({ filtros, setFiltros, onClear }) {
  const { t } = useI18n()

  const toggle = (grupo, key) => {
    const s = new Set(filtros[grupo])
    s.has(key) ? s.delete(key) : s.add(key)
    setFiltros({ ...filtros, [grupo]: s })
  }

  const hayFiltros = filtros.elements.size > 0 || filtros.amenities.size > 0 || filtros.minRating || filtros.dogsAllowed

  return (
    <div className="filters-panel">
      <h4>{t('elementsTitle')}</h4>
      <div className="chips" style={{ padding: 0 }}>
        {ELEMENTOS.map(k => (
          <button key={k} className={`chip${filtros.elements.has(k) ? ' activa' : ''}`} onClick={() => toggle('elements', k)}>
            {t(`elements.${k}`)}
          </button>
        ))}
      </div>
      <h4>{t('amenitiesTitle')}</h4>
      <div className="chips" style={{ padding: 0 }}>
        {SERVICIOS.map(k => (
          <button key={k} className={`chip${filtros.amenities.has(k) ? ' activa' : ''}`} onClick={() => toggle('amenities', k)}>
            {t(`amenities.${k}`)}
          </button>
        ))}
        <button
          className={`chip${filtros.dogsAllowed ? ' activa' : ''}`}
          onClick={() => setFiltros({ ...filtros, dogsAllowed: !filtros.dogsAllowed })}
        >
          {t('policies.dogs_allowed')}
        </button>
      </div>
      <h4>{t('minRating')}</h4>
      <div className="chips" style={{ padding: 0 }}>
        {[null, 3, 4, 4.5].map(n => (
          <button
            key={String(n)}
            className={`chip${filtros.minRating === n ? ' sol' : ''}`}
            onClick={() => setFiltros({ ...filtros, minRating: n })}
          >
            {n === null ? t('any') : `⭐ ${n}+`}
          </button>
        ))}
        {hayFiltros && (
          <button className="chip" style={{ marginLeft: 'auto' }} onClick={onClear}>
            ✕ {t('clearFilters')}
          </button>
        )}
      </div>
    </div>
  )
}

export default Filters
