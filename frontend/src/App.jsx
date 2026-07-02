import { useState, useEffect } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { Plus, LogOut, LogIn, X } from 'lucide-react'
import { useI18n } from './i18n'
import { api, auth } from './services/api'
import HomePage from './pages/HomePage'
import ParkDetailPage from './pages/ParkDetailPage'
import NewParkPage from './pages/NewParkPage'

function LoginModal({ onClose, onLogin }) {
  const { t } = useI18n()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const entrar = async (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setLoading(true)
    setError(null)
    try {
      const user = await api.login(email.trim())
      onLogin(user)
      onClose()
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="modal-fondo" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="cerrar" onClick={onClose}><X size={20} /></button>
        <h2>{t('loginTitle')}</h2>
        <p style={{ color: 'var(--tinta-suave)', marginTop: 0 }}>{t('loginText')}</p>
        {error && <p style={{ color: '#C62828', fontWeight: 700 }}>{error}</p>}
        <form onSubmit={entrar} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('emailPlaceholder')}
            required
            autoFocus
          />
          <button className="btn btn-primary" disabled={loading}>
            {loading ? '…' : t('loginBtn')}
          </button>
        </form>
      </div>
    </div>
  )
}

function App() {
  const { t, lang, setLang } = useI18n()
  const navigate = useNavigate()
  const [user, setUser] = useState(auth.getUser())
  const [showLogin, setShowLogin] = useState(false)

  useEffect(() => {
    // valida el token guardado al arrancar; si caducó, fuera sesión
    api.verifyToken().then(ok => { if (!ok) setUser(null) })
  }, [])

  const logout = () => {
    api.logout()
    setUser(null)
    navigate('/')
  }

  // Las páginas piden login abriendo el modal vía este callback
  const requireLogin = () => {
    if (auth.isAuthenticated()) return true
    setShowLogin(true)
    return false
  }

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">🌳 {t('appName')}</Link>
          <div className="header-actions">
            <select className="lang-select" value={lang} onChange={(e) => setLang(e.target.value)}>
              <option value="es">🇪🇸 ES</option>
              <option value="en">🇬🇧 EN</option>
            </select>
            <Link
              to="/new"
              className="btn btn-sol btn-sm"
              onClick={(e) => { if (!auth.isAuthenticated()) { e.preventDefault(); setShowLogin(true) } }}
            >
              <Plus size={16} /> <span className="oculta-movil">{t('addPark')}</span>
            </Link>
            {user ? (
              <button className="btn btn-ghost btn-sm" onClick={logout} title={user.email}>
                <LogOut size={16} /> {t('logout')}
              </button>
            ) : (
              <button className="btn btn-ghost btn-sm" onClick={() => setShowLogin(true)}>
                <LogIn size={16} /> {t('login')}
              </button>
            )}
          </div>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/park/:parkId" element={<ParkDetailPage requireLogin={requireLogin} user={user} />} />
        <Route path="/new" element={<NewParkPage requireLogin={requireLogin} />} />
      </Routes>

      {showLogin && <LoginModal onClose={() => setShowLogin(false)} onLogin={setUser} />}
    </>
  )
}

export default App
