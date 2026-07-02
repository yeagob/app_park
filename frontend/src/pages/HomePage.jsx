import { useState, useEffect, useCallback } from 'react'
import { Search, MapPin, List as ListIcon, Map as MapIcon, SlidersHorizontal } from 'lucide-react'
import { useI18n } from '../i18n'
import { api } from '../services/api'
import ParkCard from '../components/ParkCard'
import Filters from '../components/Filters'
import MapView from '../components/MapView'

const FILTROS_VACIOS = { elements: new Set(), amenities: new Set(), minRating: null, dogsAllowed: false }

function HomePage() {
  const { t } = useI18n()
  const [parks, setParks] = useState([])
  const [loading, setLoading] = useState(true)
  const [busqueda, setBusqueda] = useState('')
  const [filtros, setFiltros] = useState(FILTROS_VACIOS)
  const [verFiltros, setVerFiltros] = useState(false)
  const [vista, setVista] = useState('list') // list | map
  const [geo, setGeo] = useState(null) // {lat, lng} al usar "cerca de mí"
  const [radio, setRadio] = useState(10)

  const cargar = useCallback(async () => {
    setLoading(true)
    try {
      const params = {}
      if (busqueda.trim()) params.search = busqueda.trim()
      if (filtros.elements.size) params.elements = [...filtros.elements].join(',')
      if (filtros.amenities.size) params.amenities = [...filtros.amenities].join(',')
      if (filtros.minRating) params.minRating = filtros.minRating
      if (filtros.dogsAllowed) params.dogsAllowed = 'true'
      if (geo) {
        params.lat = geo.lat
        params.lng = geo.lng
        params.radius = radio
      }
      const data = await api.getParks(params)
      setParks(Array.isArray(data) ? data : data.parks || [])
    } catch (e) {
      console.error('Error cargando parques:', e)
      setParks([])
    } finally {
      setLoading(false)
    }
  }, [busqueda, filtros, geo, radio])

  // recarga con un pequeño debounce al teclear/filtrar
  useEffect(() => {
    const timer = setTimeout(cargar, 300)
    return () => clearTimeout(timer)
  }, [cargar])

  const cercaDeMi = () => {
    if (geo) { setGeo(null); return }
    navigator.geolocation?.getCurrentPosition(
      (pos) => setGeo({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => alert('No se pudo obtener tu ubicación — revisa los permisos.')
    )
  }

  return (
    <main className="container">
      <section className="hero">
        <h1>{t('tagline')}</h1>
        <p>{parks.length} 🌳 · {t('appName')}</p>
        <div className="searchbar">
          <div className="search-input">
            <Search size={17} />
            <input
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder={t('search')}
            />
          </div>
          <button className={`btn ${geo ? 'btn-primary' : 'btn-sol'}`} onClick={cercaDeMi}>
            <MapPin size={16} /> {t('nearMe')}{geo ? ' ✓' : ''}
          </button>
          <button className="btn btn-ghost" onClick={() => setVerFiltros(!verFiltros)}>
            <SlidersHorizontal size={16} /> {t('filters')}
          </button>
        </div>
        {geo && (
          <div className="chips">
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--tinta-suave)' }}>{t('radius')}:</span>
            {[1, 5, 10, 25, 50].map(km => (
              <button key={km} className={`chip${radio === km ? ' activa' : ''}`} onClick={() => setRadio(km)}>
                {km} {t('km')}
              </button>
            ))}
          </div>
        )}
      </section>

      {verFiltros && (
        <Filters filtros={filtros} setFiltros={setFiltros} onClear={() => setFiltros(FILTROS_VACIOS)} />
      )}

      {loading ? (
        <div className="spinner" />
      ) : vista === 'map' ? (
        <MapView parks={parks} center={geo ? [geo.lat, geo.lng] : null} />
      ) : parks.length === 0 ? (
        <div className="vacio">
          <span className="emoji">🌱</span>
          <h3>{t('noParks')}</h3>
          <p>{t('beFirst')}</p>
        </div>
      ) : (
        <div className="parks-grid">
          {parks.map(p => <ParkCard key={p.id} park={p} />)}
        </div>
      )}

      <div className="vista-toggle">
        <button className={vista === 'list' ? 'activa' : ''} onClick={() => setVista('list')}>
          <ListIcon size={16} /> {t('list')}
        </button>
        <button className={vista === 'map' ? 'activa' : ''} onClick={() => setVista('map')}>
          <MapIcon size={16} /> {t('map')}
        </button>
      </div>
    </main>
  )
}

export default HomePage
