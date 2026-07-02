import { createContext, useContext, useState } from 'react'

// i18n compacto ES/EN. Las claves de elementos/amenities casan con el modelo
// del backend (park.elements / park.amenities / park.policies).
const DICT = {
  es: {
    appName: 'Parks Social',
    tagline: 'Encuentra el parque perfecto para los peques',
    search: 'Buscar por nombre, ciudad…',
    nearMe: 'Cerca de mí',
    radius: 'Radio',
    filters: 'Filtros',
    clearFilters: 'Quitar filtros',
    list: 'Lista',
    map: 'Mapa',
    addPark: 'Añadir parque',
    login: 'Entrar',
    logout: 'Salir',
    loginTitle: 'Únete a Parks Social',
    loginText: 'Solo con tu email: sin contraseñas ni líos.',
    emailPlaceholder: 'tu.email@ejemplo.com',
    loginBtn: '🌳 Entrar',
    noParks: 'No hay parques que casen con tu búsqueda.',
    beFirst: 'Sé quien ponga el primero en el mapa.',
    loading: 'Cargando parques…',
    km: 'km',
    ratings: 'valoraciones',
    yourRating: 'Tu valoración',
    comments: 'Comentarios',
    writeComment: 'Cuenta tu experiencia en este parque…',
    send: 'Enviar',
    bulletin: 'Tablón del parque',
    newBulletin: 'Publicar aviso (quedadas, cumpleaños, avisos…)',
    elementsTitle: 'Juegos',
    amenitiesTitle: 'Servicios',
    policiesTitle: 'Normas',
    minRating: 'Nota mínima',
    any: 'Cualquiera',
    name: 'Nombre',
    description: 'Descripción',
    address: 'Dirección',
    city: 'Ciudad',
    country: 'País',
    pickOnMap: 'Toca el mapa para colocar el parque',
    create: 'Crear parque',
    creating: 'Creando…',
    needLogin: 'Entra con tu email para hacer esto',
    ageRange: 'Edades',
    surface: 'Suelo',
    schedule: 'Horario',
    alwaysOpen: 'Abierto 24/7',
    backToList: 'Volver',
    distance: 'a {d} km',
    elements: {
      swings: '🪀 Columpios', slides: '🛝 Toboganes', sandbox: '🏖️ Arenero',
      water_play: '💦 Juegos de agua', climbing_structure: '🧗 Estructura de trepar',
      zipline: '🎢 Tirolina', seesaw: '⚖️ Balancín', baby_area: '👶 Zona bebés',
      picnic_tables: '🧺 Mesas de picnic',
    },
    amenities: {
      water_fountain: '⛲ Fuente', restrooms: '🚻 Baños', parking: '🅿️ Parking',
      wheelchair_accessible: '♿ Accesible', fenced: '🚧 Vallado',
      nearby_cafe: '☕ Café cerca', nearby_supermarket: '🛒 Súper cerca',
    },
    policies: {
      dogs_allowed: '🐕 Perros sí', skating_allowed: '🛹 Patines sí',
    },
  },
  en: {
    appName: 'Parks Social',
    tagline: 'Find the perfect playground for your kids',
    search: 'Search by name, city…',
    nearMe: 'Near me',
    radius: 'Radius',
    filters: 'Filters',
    clearFilters: 'Clear filters',
    list: 'List',
    map: 'Map',
    addPark: 'Add park',
    login: 'Log in',
    logout: 'Log out',
    loginTitle: 'Join Parks Social',
    loginText: 'Just your email: no passwords, no fuss.',
    emailPlaceholder: 'your.email@example.com',
    loginBtn: '🌳 Log in',
    noParks: 'No parks match your search.',
    beFirst: 'Be the first to put one on the map.',
    loading: 'Loading parks…',
    km: 'km',
    ratings: 'ratings',
    yourRating: 'Your rating',
    comments: 'Comments',
    writeComment: 'Share your experience at this park…',
    send: 'Send',
    bulletin: 'Park bulletin board',
    newBulletin: 'Post a notice (meetups, birthdays, alerts…)',
    elementsTitle: 'Play elements',
    amenitiesTitle: 'Amenities',
    policiesTitle: 'Rules',
    minRating: 'Min. rating',
    any: 'Any',
    name: 'Name',
    description: 'Description',
    address: 'Address',
    city: 'City',
    country: 'Country',
    pickOnMap: 'Tap the map to place the park',
    create: 'Create park',
    creating: 'Creating…',
    needLogin: 'Log in with your email to do this',
    ageRange: 'Ages',
    surface: 'Surface',
    schedule: 'Hours',
    alwaysOpen: 'Open 24/7',
    backToList: 'Back',
    distance: '{d} km away',
    elements: {
      swings: '🪀 Swings', slides: '🛝 Slides', sandbox: '🏖️ Sandbox',
      water_play: '💦 Water play', climbing_structure: '🧗 Climbing structure',
      zipline: '🎢 Zipline', seesaw: '⚖️ Seesaw', baby_area: '👶 Baby area',
      picnic_tables: '🧺 Picnic tables',
    },
    amenities: {
      water_fountain: '⛲ Fountain', restrooms: '🚻 Restrooms', parking: '🅿️ Parking',
      wheelchair_accessible: '♿ Accessible', fenced: '🚧 Fenced',
      nearby_cafe: '☕ Café nearby', nearby_supermarket: '🛒 Store nearby',
    },
    policies: {
      dogs_allowed: '🐕 Dogs OK', skating_allowed: '🛹 Skating OK',
    },
  },
}

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('parks_lang') || 'es')
  const cambiar = (l) => {
    setLang(l)
    localStorage.setItem('parks_lang', l)
  }
  const t = (key, vars) => {
    let v = key.split('.').reduce((o, k) => (o ? o[k] : undefined), DICT[lang]) ?? key
    if (vars) for (const [k, val] of Object.entries(vars)) v = v.replace(`{${k}}`, val)
    return v
  }
  return <I18nContext.Provider value={{ lang, setLang: cambiar, t }}>{children}</I18nContext.Provider>
}

export const useI18n = () => useContext(I18nContext)
