// API del backend de Parks Social. En dev, Vite hace proxy de /api → :3001;
// en producción se apunta con VITE_API_URL.
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

export const auth = {
  getToken: () => localStorage.getItem('parks_token'),
  setToken: (t) => localStorage.setItem('parks_token', t),
  getUser: () => {
    const u = localStorage.getItem('parks_user')
    return u ? JSON.parse(u) : null
  },
  setUser: (u) => localStorage.setItem('parks_user', JSON.stringify(u)),
  clear: () => {
    localStorage.removeItem('parks_token')
    localStorage.removeItem('parks_user')
  },
  isAuthenticated: () => !!localStorage.getItem('parks_token'),
}

async function req(path, { method = 'GET', body, formData, authd = true } = {}) {
  const headers = {}
  if (!formData) headers['Content-Type'] = 'application/json'
  if (authd && auth.isAuthenticated()) headers['Authorization'] = `Bearer ${auth.getToken()}`
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: formData || (body !== undefined ? JSON.stringify(body) : undefined),
  })
  if (!res.ok) {
    let msg = `HTTP ${res.status}`
    try { msg = (await res.json()).error || msg } catch { /* nada */ }
    throw new Error(msg)
  }
  return res.json()
}

export const api = {
  // Auth
  async login(email) {
    const data = await req('/auth/login', { method: 'POST', body: { email }, authd: false })
    auth.setToken(data.user.token)
    auth.setUser(data.user)
    return data.user
  },
  async verifyToken() {
    if (!auth.isAuthenticated()) return false
    try {
      await req('/auth/verify')
      return true
    } catch {
      auth.clear()
      return false
    }
  },
  logout() {
    auth.clear()
  },

  // Parks
  getParks(filters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== '') params.append(k, v)
    })
    const qs = params.toString()
    return req(`/parks${qs ? '?' + qs : ''}`, { authd: false })
  },
  getPark: (id) => req(`/parks/${id}`, { authd: false }),
  createPark: (data) => req('/parks', { method: 'POST', body: data }),
  updatePark: (id, data) => req(`/parks/${id}`, { method: 'PUT', body: data }),
  ratePark: (id, rating) => req(`/parks/${id}/rate`, { method: 'POST', body: { rating } }),

  // Comments
  getComments: (parkId) => req(`/comments/${parkId}`, { authd: false }),
  addComment: (parkId, data) => req(`/comments/${parkId}`, { method: 'POST', body: data }),
  likeComment: (parkId, commentId) => req(`/comments/${parkId}/${commentId}/like`, { method: 'POST' }),

  // Photos
  uploadMainPhoto(parkId, file) {
    const fd = new FormData()
    fd.append('photo', file)
    return req(`/photos/${parkId}/main`, { method: 'POST', formData: fd })
  },
  uploadGalleryPhoto(parkId, file) {
    const fd = new FormData()
    fd.append('photo', file)
    return req(`/photos/${parkId}/gallery`, { method: 'POST', formData: fd })
  },

  // Bulletins (tablón)
  getBulletins: (parkId) => req(`/bulletins/${parkId}`, { authd: false }),
  createBulletin: (parkId, data) => req(`/bulletins/${parkId}`, { method: 'POST', body: data }),
  updateBulletin: (parkId, id, data) => req(`/bulletins/${parkId}/${id}`, { method: 'PUT', body: data }),
  deleteBulletin: (parkId, id) => req(`/bulletins/${parkId}/${id}`, { method: 'DELETE' }),
}

export default api
