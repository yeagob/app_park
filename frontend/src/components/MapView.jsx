import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import L from 'leaflet'
import { useI18n } from '../i18n'
import Stars from './Stars'

// Icono de marcador con divIcon emoji (sin assets de leaflet rotos en bundlers)
const iconoParque = L.divIcon({
  className: '',
  html: '<div style="font-size:28px; filter: drop-shadow(0 2px 2px rgba(0,0,0,.4));">🌳</div>',
  iconSize: [28, 28],
  iconAnchor: [14, 26],
  popupAnchor: [0, -24],
})

function Recentrar({ center }) {
  const map = useMap()
  useEffect(() => {
    if (center) map.setView(center, map.getZoom())
  }, [center, map])
  return null
}

function MapView({ parks, center, height }) {
  const { t } = useI18n()
  const inicio = center || (parks[0]?.location?.coordinates
    ? [parks[0].location.coordinates.lat, parks[0].location.coordinates.lng]
    : [40.4168, -3.7038]) // Madrid por defecto

  return (
    <div className="map-wrap" style={height ? { height, minHeight: 0, margin: 0 } : undefined}>
      <MapContainer center={inicio} zoom={13} scrollWheelZoom>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Recentrar center={center} />
        {parks.filter(p => p.location?.coordinates).map(p => (
          <Marker
            key={p.id}
            position={[p.location.coordinates.lat, p.location.coordinates.lng]}
            icon={iconoParque}
          >
            <Popup>
              <div className="map-popup">
                <h4>{p.name}</h4>
                <Stars value={p.rating?.average || 0} size={13} />
                <span style={{ fontSize: '0.78rem', marginLeft: 4 }}>
                  {(p.rating?.average || 0).toFixed(1)} · {p.rating?.count || 0} {t('ratings')}
                </span>
                <div style={{ marginTop: 6 }}>
                  <Link to={`/park/${p.id}`}>→ {p.name}</Link>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}

export default MapView
