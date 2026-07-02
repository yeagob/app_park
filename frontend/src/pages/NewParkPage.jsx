import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { useI18n } from '../i18n'
import { api } from '../services/api'

const ELEMENTOS = ['swings', 'slides', 'sandbox', 'water_play', 'climbing_structure', 'zipline', 'seesaw', 'baby_area', 'picnic_tables']
const SERVICIOS = ['water_fountain', 'restrooms', 'parking', 'wheelchair_accessible', 'fenced', 'nearby_cafe', 'nearby_supermarket']

const pin = L.divIcon({
  className: '',
  html: '<div style="font-size:30px; filter: drop-shadow(0 2px 2px rgba(0,0,0,.4));">📍</div>',
  iconSize: [30, 30],
  iconAnchor: [15, 28],
})

function SelectorUbicacion({ pos, setPos }) {
  useMapEvents({ click: (e) => setPos([e.latlng.lat, e.latlng.lng]) })
  return pos ? <Marker position={pos} icon={pin} /> : null
}

function NewParkPage({ requireLogin }) {
  const { t } = useI18n()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', description: '', address: '', city: '', country: '' })
  const [elements, setElements] = useState({})
  const [amenities, setAmenities] = useState({})
  const [dogs, setDogs] = useState(false)
  const [pos, setPos] = useState(null)
  const [centro, setCentro] = useState([40.4168, -3.7038])
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    requireLogin()
    navigator.geolocation?.getCurrentPosition(
      (p) => setCentro([p.coords.latitude, p.coords.longitude]),
      () => { /* Madrid por defecto */ }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const toggle = (setter) => (k) => setter(prev => ({ ...prev, [k]: !prev[k] }))

  const crear = async (e) => {
    e.preventDefault()
    if (!requireLogin()) return
    if (!pos) { alert(t('pickOnMap')); return }
    setEnviando(true)
    try {
      const park = await api.createPark({
        name: form.name.trim(),
        description: form.description.trim(),
        location: {
          address: form.address.trim(),
          city: form.city.trim(),
          country: form.country.trim(),
          coordinates: { lat: pos[0], lng: pos[1] },
        },
        elements,
        amenities,
        policies: { dogs_allowed: dogs },
      })
      navigate(`/park/${park.id || park.park?.id}`)
    } catch (err) {
      alert(err.message)
      setEnviando(false)
    }
  }

  return (
    <main className="container" style={{ maxWidth: 760, paddingTop: '1.4rem', paddingBottom: '3rem' }}>
      <h1 style={{ color: 'var(--bosque-oscuro)' }}>🌳 {t('addPark')}</h1>
      <form onSubmit={crear} className="form-grid">
        <div>
          <label>{t('name')} *</label>
          <input value={form.name} onChange={set('name')} required maxLength={120} />
        </div>
        <div>
          <label>{t('description')} *</label>
          <textarea value={form.description} onChange={set('description')} rows={3} required maxLength={1000} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.7rem' }}>
          <div>
            <label>{t('address')}</label>
            <input value={form.address} onChange={set('address')} />
          </div>
          <div>
            <label>{t('city')} *</label>
            <input value={form.city} onChange={set('city')} required />
          </div>
          <div>
            <label>{t('country')}</label>
            <input value={form.country} onChange={set('country')} />
          </div>
        </div>

        <div>
          <label>📍 {t('pickOnMap')} *</label>
          <div className="pick-map">
            <MapContainer center={centro} zoom={14} style={{ height: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <SelectorUbicacion pos={pos} setPos={setPos} />
            </MapContainer>
          </div>
          {pos && <small style={{ fontWeight: 700, color: 'var(--bosque)' }}>✓ {pos[0].toFixed(5)}, {pos[1].toFixed(5)}</small>}
        </div>

        <div>
          <label>{t('elementsTitle')}</label>
          <div className="check-grid">
            {ELEMENTOS.map(k => (
              <label key={k} className="check-item">
                <input type="checkbox" checked={!!elements[k]} onChange={() => toggle(setElements)(k)} />
                {t(`elements.${k}`)}
              </label>
            ))}
          </div>
        </div>
        <div>
          <label>{t('amenitiesTitle')}</label>
          <div className="check-grid">
            {SERVICIOS.map(k => (
              <label key={k} className="check-item">
                <input type="checkbox" checked={!!amenities[k]} onChange={() => toggle(setAmenities)(k)} />
                {t(`amenities.${k}`)}
              </label>
            ))}
            <label className="check-item">
              <input type="checkbox" checked={dogs} onChange={() => setDogs(!dogs)} />
              {t('policies.dogs_allowed')}
            </label>
          </div>
        </div>

        <button className="btn btn-primary" disabled={enviando} style={{ fontSize: '1.05rem', padding: '0.8rem' }}>
          {enviando ? t('creating') : `🌱 ${t('create')}`}
        </button>
      </form>
    </main>
  )
}

export default NewParkPage
