import { useState, useEffect, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Heart, Megaphone, Clock } from 'lucide-react'
import { useI18n } from '../i18n'
import { api } from '../services/api'
import Stars from '../components/Stars'
import MapView from '../components/MapView'

function Bloque({ titulo, dict, data, t }) {
  const claves = Object.keys(dict)
  if (!data || claves.every(k => data[k] === undefined)) return null
  return (
    <>
      <h3>{titulo}</h3>
      <div className="feature-list" style={{ marginBottom: '1rem' }}>
        {claves.filter(k => data[k] !== undefined).map(k => (
          <span key={k} className={`feature${data[k] ? '' : ' no'}`}>{t(`${dict._ns}.${k}`)}</span>
        ))}
      </div>
    </>
  )
}

function ParkDetailPage({ requireLogin, user }) {
  const { parkId } = useParams()
  const { t, lang } = useI18n()
  const [park, setPark] = useState(null)
  const [comments, setComments] = useState([])
  const [bulletins, setBulletins] = useState([])
  const [nuevoComentario, setNuevoComentario] = useState('')
  const [nuevoAviso, setNuevoAviso] = useState('')
  const [error, setError] = useState(null)

  const cargar = useCallback(async () => {
    try {
      const [p, c, b] = await Promise.all([
        api.getPark(parkId),
        api.getComments(parkId).catch(() => []),
        api.getBulletins(parkId).catch(() => []),
      ])
      setPark(p)
      setComments(Array.isArray(c) ? c : c.comments || [])
      setBulletins(Array.isArray(b) ? b : b.bulletins || [])
    } catch (e) {
      setError(e.message)
    }
  }, [parkId])

  useEffect(() => { cargar() }, [cargar])

  const valorar = async (n) => {
    if (!requireLogin()) return
    try {
      await api.ratePark(parkId, n)
      cargar()
    } catch (e) { alert(e.message) }
  }

  const comentar = async (e) => {
    e.preventDefault()
    if (!requireLogin() || !nuevoComentario.trim()) return
    try {
      await api.addComment(parkId, { text: nuevoComentario.trim() })
      setNuevoComentario('')
      cargar()
    } catch (err) { alert(err.message) }
  }

  const publicarAviso = async (e) => {
    e.preventDefault()
    if (!requireLogin() || !nuevoAviso.trim()) return
    try {
      await api.createBulletin(parkId, { text: nuevoAviso.trim() })
      setNuevoAviso('')
      cargar()
    } catch (err) { alert(err.message) }
  }

  const like = async (commentId) => {
    if (!requireLogin()) return
    try {
      await api.likeComment(parkId, commentId)
      cargar()
    } catch (err) { alert(err.message) }
  }

  if (error) return <main className="container"><div className="vacio"><span className="emoji">🥀</span>{error}</div></main>
  if (!park) return <main className="container"><div className="spinner" /></main>

  const fecha = (iso) => new Date(iso).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <main className="container" style={{ paddingTop: '1rem' }}>
      <Link to="/" className="btn btn-ghost btn-sm" style={{ marginBottom: '0.7rem' }}>
        <ArrowLeft size={15} /> {t('backToList')}
      </Link>

      <div
        className="detail-hero"
        style={park.photos?.main ? { backgroundImage: `url(${park.photos.main})` } : undefined}
      >
        <div className="detail-hero-inner">
          <h1>{park.name}</h1>
          <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', flexWrap: 'wrap', marginTop: 4 }}>
            <Stars value={park.rating?.average || 0} size={17} />
            <b>{(park.rating?.average || 0).toFixed(1)}</b>
            <span style={{ opacity: 0.85, fontSize: '0.85rem' }}>{park.rating?.count || 0} {t('ratings')}</span>
            <span style={{ opacity: 0.85, fontSize: '0.85rem' }}>📍 {park.location?.address}</span>
          </div>
        </div>
      </div>

      <div className="detail-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div className="panel">
            <p style={{ marginTop: 0, fontSize: '1.02rem' }}>{park.description}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', fontWeight: 700, color: 'var(--tinta-suave)' }}>
              {park.age_range && <span>👶 {t('ageRange')}: {park.age_range}</span>}
              {park.surface && <span>🏖️ {t('surface')}: {park.surface}</span>}
              <span><Clock size={13} style={{ verticalAlign: -2 }} /> {park.hours?.always_open ? t('alwaysOpen') : park.hours?.schedule}</span>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <Bloque titulo={t('elementsTitle')} dict={{ _ns: 'elements', swings: 1, slides: 1, sandbox: 1, water_play: 1, climbing_structure: 1, zipline: 1, seesaw: 1, baby_area: 1, picnic_tables: 1 }} data={park.elements} t={t} />
              {park.custom_elements?.length > 0 && (
                <div className="feature-list" style={{ marginBottom: '1rem' }}>
                  {park.custom_elements.map((c, i) => <span key={i} className="feature">✨ {c}</span>)}
                </div>
              )}
              <Bloque titulo={t('amenitiesTitle')} dict={{ _ns: 'amenities', water_fountain: 1, restrooms: 1, parking: 1, wheelchair_accessible: 1, fenced: 1, nearby_cafe: 1, nearby_supermarket: 1 }} data={park.amenities} t={t} />
              <Bloque titulo={t('policiesTitle')} dict={{ _ns: 'policies', dogs_allowed: 1, skating_allowed: 1 }} data={park.policies} t={t} />
            </div>
            <h3>{t('yourRating')}</h3>
            <Stars value={0} size={26} onRate={valorar} />
          </div>

          <div className="panel">
            <h3>💬 {t('comments')} ({comments.length})</h3>
            <form onSubmit={comentar} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.6rem' }}>
              <input
                value={nuevoComentario}
                onChange={(e) => setNuevoComentario(e.target.value)}
                placeholder={t('writeComment')}
              />
              <button className="btn btn-primary btn-sm">{t('send')}</button>
            </form>
            {comments.map(c => (
              <div key={c.id} className="comment">
                <span className="quien">{c.author || c.user || 'anon'}</span>
                <span className="cuando">{c.created_at ? fecha(c.created_at) : ''}</span>
                <p>{c.text}</p>
                <button className="like-btn" onClick={() => like(c.id)}>
                  <Heart size={13} /> {c.likes?.length ?? c.likes ?? 0}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {park.location?.coordinates && (
            <div className="panel" style={{ padding: '0.6rem' }}>
              <MapView parks={[park]} center={[park.location.coordinates.lat, park.location.coordinates.lng]} height={260} />
            </div>
          )}
          <div className="panel">
            <h3><Megaphone size={17} style={{ verticalAlign: -3 }} /> {t('bulletin')}</h3>
            <form onSubmit={publicarAviso} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.7rem' }}>
              <input
                value={nuevoAviso}
                onChange={(e) => setNuevoAviso(e.target.value)}
                placeholder={t('newBulletin')}
              />
              <button className="btn btn-sol btn-sm">{t('send')}</button>
            </form>
            {bulletins.map(b => (
              <div key={b.id} className="bulletin-item">
                <b style={{ fontSize: '0.8rem' }}>{b.author || 'anon'}</b>
                <span style={{ fontSize: '0.72rem', color: 'var(--tinta-suave)', marginLeft: 6 }}>{b.created_at ? fecha(b.created_at) : ''}</span>
                <p style={{ margin: '0.2rem 0 0' }}>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default ParkDetailPage
