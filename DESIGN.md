# 🏗️ Parks Social Network - Documento de Diseño Técnico

## 📑 Tabla de Contenidos
1. [Visión General](#visión-general)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Modelos de Datos](#modelos-de-datos)
4. [API RESTful](#api-restful)
5. [Sistema de Autenticación](#sistema-de-autenticación)
6. [Frontend - Componentes](#frontend---componentes)
7. [Sistema de Archivos](#sistema-de-archivos)
8. [Internacionalización (i18n)](#internacionalización-i18n)
9. [Geolocalización](#geolocalización)
10. [Flujos de Usuario](#flujos-de-usuario)
11. [Decisiones de Diseño](#decisiones-de-diseño)
12. [Seguridad](#seguridad)
13. [Testing](#testing)
14. [Consideraciones de Performance](#consideraciones-de-performance)
15. [Limitaciones y Mejoras Futuras](#limitaciones-y-mejoras-futuras)

---

## Visión General

### 📋 Descripción del Proyecto
Parks Social Network es una red social de parques infantiles que permite a las familias:
- **Descubrir** parques cercanos mediante geolocalización
- **Compartir** información detallada sobre parques
- **Evaluar** y comentar experiencias en parques
- **Filtrar** parques por características específicas
- **Visualizar** parques en un mapa interactivo

### 🎯 Objetivos del MVP
1. Crear una plataforma funcional para gestión de parques infantiles
2. Implementar autenticación simple pero segura
3. Proveer búsqueda y filtrado avanzado
4. Soporte multiidioma (ES/EN)
5. Sistema de comunidad (comentarios, valoraciones)
6. Arquitectura escalable para futuras mejoras

### 🛠️ Stack Tecnológico

**Backend:**
- Node.js 14+
- Express 4.x - Framework web minimalista
- Multer - Gestión de subida de archivos
- Geolib - Cálculos geográficos y de distancia
- UUID - Generación de IDs únicos y tokens
- Jest + Supertest - Testing

**Frontend:**
- JavaScript Vanilla ES6+
- HTML5 semántico
- CSS3 (Grid, Flexbox, Custom Properties)
- Leaflet.js - Mapas interactivos
- LocalStorage API - Persistencia del cliente

**Almacenamiento:**
- Sistema de archivos JSON (sin base de datos)
- Almacenamiento de imágenes en disco

---

## Arquitectura del Sistema

### 🏛️ Arquitectura General

```
┌─────────────────────────────────────────────────────────────┐
│                         FRONTEND                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   app.js     │  │   api.js     │  │   i18n.js    │      │
│  │  (Controlador│  │  (Servicio   │  │ (Traducciones│      │
│  │   principal) │  │   HTTP)      │  │   ES/EN)     │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ parkCard.js  │  │parkDetail.js │  │   map.js     │      │
│  │ (Componente) │  │ (Componente) │  │  (Leaflet)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
                            ↕ HTTP (Fetch API)
┌─────────────────────────────────────────────────────────────┐
│                         BACKEND                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  server.js   │→ │ auth.js      │  │  parks.js    │      │
│  │  (Express)   │  │ (Routes)     │  │  (Routes)    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                    ┌──────────────┐  ┌──────────────┐      │
│                    │ comments.js  │  │  photos.js   │      │
│                    │ (Routes)     │  │  (Routes)    │      │
│                    └──────────────┘  └──────────────┘      │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Middleware                               │  │
│  │  - authMiddleware.js (Protección de rutas)           │  │
│  │  - cors (Cross-Origin)                               │  │
│  │  - express.json (Parser JSON)                        │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              Utilidades                               │  │
│  │  - fileSystem.js (CRUD archivos JSON)                │  │
│  │  - geoUtils.js (Cálculos geográficos)                │  │
│  │  - auth.js (Login/Registro/Tokens)                   │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│                    ALMACENAMIENTO                            │
│  /data                                                       │
│    ├── index.json (Índice de parques)                       │
│    ├── users.json (Usuarios y tokens)                       │
│    ├── /parks                                               │
│    │   ├── park_001.json                                    │
│    │   ├── park_002.json                                    │
│    │   └── ...                                              │
│    ├── /comments                                            │
│    │   ├── park_001_comments.json                           │
│    │   └── ...                                              │
│    └── /photos                                              │
│        ├── /park_001                                        │
│        │   ├── main.jpg                                     │
│        │   ├── gallery_1.jpg                                │
│        │   └── ...                                          │
│        └── ...                                              │
└─────────────────────────────────────────────────────────────┘
```

### 📦 Estructura de Directorios

```
app_park/
│
├── backend/
│   ├── data/                    # Almacenamiento de datos
│   │   ├── index.json          # Índice maestro de parques
│   │   ├── users.json          # Usuarios y tokens
│   │   ├── parks/              # Archivos JSON de parques
│   │   ├── comments/           # Archivos JSON de comentarios
│   │   └── photos/             # Imágenes de parques
│   │
│   ├── middleware/
│   │   └── authMiddleware.js   # Middleware de autenticación
│   │
│   ├── routes/
│   │   ├── auth.js             # Rutas de autenticación
│   │   ├── parks.js            # CRUD de parques
│   │   ├── comments.js         # Sistema de comentarios
│   │   └── photos.js           # Subida de imágenes
│   │
│   ├── utils/
│   │   ├── fileSystem.js       # Operaciones con archivos
│   │   ├── geoUtils.js         # Cálculos geográficos
│   │   └── auth.js             # Lógica de autenticación
│   │
│   ├── __tests__/              # Tests automatizados
│   │   └── api.test.js         # 30+ tests de integración
│   │
│   ├── server.js               # Punto de entrada
│   ├── seed.js                 # Script de datos de prueba
│   ├── package.json
│   └── jest.config.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── parkCard.js     # Tarjeta de parque
    │   │   └── parkDetail.js   # Detalle completo
    │   │
    │   ├── pages/
    │   │   └── map.js          # Vista de mapa
    │   │
    │   ├── services/
    │   │   ├── app.js          # Controlador principal
    │   │   ├── api.js          # Cliente HTTP
    │   │   └── i18n.js         # Sistema de traducción
    │   │
    │   └── styles/
    │       └── main.css        # Estilos globales
    │
    ├── index.html              # Punto de entrada
    └── package.json
```

---

## Modelos de Datos

### 🏞️ Park (Parque)

```json
{
  "id": "park_001",
  "name": "Parque de la Alameda",
  "description": "Parque familiar con zona de juegos completa",

  "location": {
    "address": "Calle Mayor 123",
    "coordinates": {
      "lat": 40.4168,
      "lng": -3.7038
    },
    "city": "Madrid",
    "country": "España"
  },

  "hours": {
    "always_open": true,
    "schedule": "24/7"
  },

  "rating": {
    "average": 4.5,
    "count": 23
  },

  "photos": {
    "main": "park_001/main.jpg",
    "gallery": [
      "park_001/gallery_1.jpg",
      "park_001/gallery_2.jpg"
    ]
  },

  "elements": {
    "swings": true,
    "slides": true,
    "sandbox": true,
    "water_play": false,
    "climbing_structure": true,
    "zipline": false,
    "seesaw": true,
    "baby_area": true,
    "picnic_tables": true
  },

  "custom_elements": [
    "Rocódromo",
    "Pista de skate"
  ],

  "amenities": {
    "water_fountain": true,
    "restrooms": true,
    "parking": true,
    "wheelchair_accessible": true,
    "fenced": true,
    "nearby_cafe": true,
    "cafe_with_playground_view": false,
    "nearby_supermarket": false
  },

  "policies": {
    "dogs_allowed": true,
    "skating_allowed": false
  },

  "surface": "rubber",
  "condition": "excellent",
  "weather_notes": {},
  "age_range": "0-12",

  "created_at": "2024-01-15T10:30:00.000Z",
  "updated_at": "2024-01-20T15:45:00.000Z",
  "created_by": "usuario@example.com"
}
```

**Campos principales:**
- `id`: Identificador único (park_XXX)
- `name`: Nombre del parque
- `description`: Descripción libre del parque
- `location`: Ubicación completa con coordenadas GPS
- `hours`: Horarios de apertura
- `rating`: Sistema de valoración (promedio y cantidad)
- `photos`: Foto principal y galería
- `elements`: Elementos de juego disponibles (booleanos)
- `custom_elements`: Elementos personalizados añadidos por usuarios
- `amenities`: Servicios y comodidades
- `policies`: Políticas del parque (perros, patines, etc.)
- `surface`: Tipo de superficie (rubber/sand/grass/mixed)
- `condition`: Estado del parque (excellent/good/fair/needsMaintenance)
- `age_range`: Rango de edad recomendado
- `created_by`: Email del usuario creador

### 💬 Comment (Comentario)

```json
{
  "id": "uuid-v4",
  "author": "Juan Pérez",
  "text": "Excelente parque para niños pequeños. Muy limpio.",
  "rating": 5,
  "likes": 12,
  "created_at": "2024-01-20T14:30:00.000Z",
  "updated_at": "2024-01-20T14:30:00.000Z"
}
```

**Estructura de archivo de comentarios:**
```json
{
  "parkId": "park_001",
  "comments": [
    { /* comentario 1 */ },
    { /* comentario 2 */ }
  ]
}
```

### 👤 User (Usuario)

```json
{
  "id": "uuid-v4",
  "email": "usuario@example.com",
  "token": "generated-token-uuid",
  "created_at": "2024-01-15T10:00:00.000Z",
  "last_login": "2024-01-20T09:15:00.000Z"
}
```

**Estructura de archivo de usuarios:**
```json
{
  "users": [
    { /* usuario 1 */ },
    { /* usuario 2 */ }
  ]
}
```

### 📇 Index (Índice)

```json
{
  "parks": ["park_001", "park_002", "park_003"],
  "lastId": 3
}
```

---

## API RESTful

### 🔐 Autenticación

#### POST `/api/auth/login`
Inicia sesión o registra un nuevo usuario.

**Request:**
```json
{
  "email": "usuario@example.com"
}
```

**Response (200):**
```json
{
  "message": "Autenticación exitosa",
  "user": {
    "id": "uuid",
    "email": "usuario@example.com",
    "token": "generated-token"
  }
}
```

**Errores:**
- `400` - Email no proporcionado
- `500` - Error del servidor

#### GET `/api/auth/verify`
Verifica si un token es válido.

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "valid": true,
  "user": {
    "id": "uuid",
    "email": "usuario@example.com"
  }
}
```

**Errores:**
- `401` - Token no proporcionado o inválido
- `500` - Error del servidor

---

### 🏞️ Parques

#### GET `/api/parks`
Obtiene todos los parques con filtros opcionales.

**Query Parameters:**
- `search` (string) - Búsqueda por texto (nombre, dirección, ciudad)
- `lat` (number) - Latitud para búsqueda por proximidad
- `lng` (number) - Longitud para búsqueda por proximidad
- `radius` (number) - Radio en km para búsqueda por proximidad
- `elements` (string) - Elementos requeridos separados por coma (ej: "swings,slides")
- `amenities` (string) - Servicios requeridos separados por coma
- `minRating` (number) - Valoración mínima (1-5)
- `dogsAllowed` (boolean) - Perros permitidos
- `wheelchairAccessible` (boolean) - Accesible para sillas de ruedas
- `sortBy` (string) - Ordenar por: "rating", "newest", "name", "distance"
- `page` (number) - Página (default: 1)
- `limit` (number) - Resultados por página (default: 50)

**Response (200):**
```json
{
  "total": 150,
  "page": 1,
  "limit": 50,
  "parks": [
    { /* parque 1 */ },
    { /* parque 2 */ }
  ]
}
```

**Ejemplos:**
```bash
# Buscar parques con columpios y toboganes
GET /api/parks?elements=swings,slides

# Buscar parques cerca de una ubicación
GET /api/parks?lat=40.4168&lng=-3.7038&radius=5

# Buscar parques con valoración mínima 4, accesibles y que permitan perros
GET /api/parks?minRating=4&wheelchairAccessible=true&dogsAllowed=true

# Buscar por texto
GET /api/parks?search=central

# Ordenar por valoración
GET /api/parks?sortBy=rating
```

#### GET `/api/parks/:id`
Obtiene un parque específico.

**Response (200):**
```json
{
  "id": "park_001",
  "name": "Parque Central",
  /* resto de campos del parque */
}
```

**Errores:**
- `404` - Parque no encontrado

#### POST `/api/parks` 🔒
Crea un nuevo parque (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "name": "Parque Nuevo",
  "description": "Un parque familiar excelente",
  "location": {
    "address": "Calle Nueva 1",
    "coordinates": {
      "lat": 40.4168,
      "lng": -3.7038
    },
    "city": "Madrid",
    "country": "España"
  },
  "elements": {
    "swings": true,
    "slides": true,
    "sandbox": false
  },
  "amenities": {
    "water_fountain": true,
    "restrooms": true
  },
  "policies": {
    "dogs_allowed": true
  },
  "surface": "rubber",
  "condition": "excellent"
}
```

**Response (201):**
```json
{
  "id": "park_042",
  "name": "Parque Nuevo",
  /* parque completo con campos auto-generados */
}
```

**Errores:**
- `401` - No autenticado
- `500` - Error al crear parque

#### PUT `/api/parks/:id` 🔒
Actualiza un parque existente (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "name": "Parque Actualizado",
  "description": "Descripción actualizada"
}
```

**Response (200):**
```json
{
  "id": "park_001",
  /* parque completo actualizado */
}
```

**Errores:**
- `401` - No autenticado
- `404` - Parque no encontrado

#### DELETE `/api/parks/:id` 🔒
Elimina un parque (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Parque eliminado correctamente"
}
```

**Errores:**
- `401` - No autenticado
- `404` - Parque no encontrado

#### POST `/api/parks/:id/rate` 🔒
Añade una valoración a un parque (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "rating": 5
}
```

**Response (200):**
```json
{
  "id": "park_001",
  "rating": {
    "average": 4.6,
    "count": 24
  },
  /* resto del parque */
}
```

**Errores:**
- `400` - Rating fuera del rango 1-5
- `401` - No autenticado
- `404` - Parque no encontrado

---

### 💬 Comentarios

#### GET `/api/comments/:parkId`
Obtiene todos los comentarios de un parque.

**Response (200):**
```json
{
  "parkId": "park_001",
  "total": 15,
  "comments": [
    {
      "id": "uuid",
      "author": "Juan",
      "text": "Muy buen parque",
      "rating": 5,
      "likes": 3,
      "created_at": "2024-01-20T14:30:00.000Z"
    }
  ]
}
```

#### POST `/api/comments/:parkId` 🔒
Añade un comentario a un parque (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "author": "Juan Pérez",
  "text": "Excelente parque para niños",
  "rating": 5
}
```

**Response (201):**
```json
{
  "id": "uuid",
  "author": "Juan Pérez",
  "text": "Excelente parque para niños",
  "rating": 5,
  "likes": 0,
  "created_at": "2024-01-20T14:30:00.000Z"
}
```

**Errores:**
- `400` - Faltan campos requeridos
- `401` - No autenticado

#### PUT `/api/comments/:parkId/:commentId` 🔒
Edita un comentario (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Request:**
```json
{
  "text": "Texto actualizado",
  "rating": 4
}
```

**Response (200):**
```json
{
  "id": "uuid",
  /* comentario actualizado */
}
```

**Errores:**
- `401` - No autenticado
- `404` - Comentario no encontrado

#### DELETE `/api/comments/:parkId/:commentId` 🔒
Elimina un comentario (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Comentario eliminado correctamente"
}
```

**Errores:**
- `401` - No autenticado
- `404` - Comentario no encontrado

#### POST `/api/comments/:parkId/:commentId/like` 🔒
Da "me gusta" a un comentario (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": "uuid",
  "likes": 13,
  /* resto del comentario */
}
```

**Errores:**
- `401` - No autenticado
- `404` - Comentario no encontrado

#### POST `/api/comments/:parkId/:commentId/unlike` 🔒
Quita "me gusta" de un comentario (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "id": "uuid",
  "likes": 12,
  /* resto del comentario */
}
```

**Errores:**
- `401` - No autenticado
- `404` - Comentario no encontrado

---

### 📸 Fotos

#### GET `/api/photos/:parkId`
Obtiene todas las fotos de un parque.

**Response (200):**
```json
{
  "parkId": "park_001",
  "main": "park_001/main.jpg",
  "gallery": [
    "park_001/gallery_1.jpg",
    "park_001/gallery_2.jpg"
  ],
  "urls": {
    "main": "http://localhost:3001/photos/park_001/main.jpg",
    "gallery": [
      "http://localhost:3001/photos/park_001/gallery_1.jpg",
      "http://localhost:3001/photos/park_001/gallery_2.jpg"
    ]
  }
}
```

#### POST `/api/photos/:parkId/main` 🔒
Sube la foto principal del parque (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `photo` - Archivo de imagen (JPEG, PNG, GIF, WebP)
- Tamaño máximo: 5MB

**Response (200):**
```json
{
  "message": "Foto principal subida correctamente",
  "filename": "main.jpg",
  "url": "http://localhost:3001/photos/park_001/main.jpg"
}
```

**Errores:**
- `400` - No se proporcionó archivo
- `401` - No autenticado
- `404` - Parque no encontrado
- `413` - Archivo demasiado grande

#### POST `/api/photos/:parkId/gallery` 🔒
Añade una foto a la galería del parque (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `photo` - Archivo de imagen
- Tamaño máximo: 5MB

**Response (200):**
```json
{
  "message": "Foto añadida a la galería",
  "filename": "gallery_3.jpg",
  "url": "http://localhost:3001/photos/park_001/gallery_3.jpg"
}
```

**Errores:**
- `400` - No se proporcionó archivo
- `401` - No autenticado
- `404` - Parque no encontrado

#### DELETE `/api/photos/:parkId/gallery/:filename` 🔒
Elimina una foto de la galería (requiere autenticación).

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "message": "Foto eliminada correctamente"
}
```

**Errores:**
- `401` - No autenticado
- `404` - Foto no encontrada

---

## Sistema de Autenticación

### 🔐 Flujo de Autenticación

```
┌─────────────┐                                  ┌─────────────┐
│   Usuario   │                                  │   Backend   │
└──────┬──────┘                                  └──────┬──────┘
       │                                                 │
       │  1. POST /api/auth/login                       │
       │     { email: "user@example.com" }              │
       │────────────────────────────────────────────────>│
       │                                                 │
       │                              2. Buscar usuario │
       │                           en users.json o crear│
       │                                                 │
       │                           3. Generar token UUID│
       │                                                 │
       │  4. Response                                    │
       │     { user: { id, email, token } }             │
       │<────────────────────────────────────────────────│
       │                                                 │
       │  5. Guardar token en localStorage              │
       │                                                 │
       │                                                 │
       │  6. Request a ruta protegida                   │
       │     Authorization: Bearer <token>              │
       │────────────────────────────────────────────────>│
       │                                                 │
       │                         7. Middleware verifica │
       │                           token en users.json  │
       │                                                 │
       │  8. Response con datos                         │
       │<────────────────────────────────────────────────│
       │                                                 │
```

### 🔑 Middleware de Autenticación

**Archivo:** `backend/middleware/authMiddleware.js`

**Funcionamiento:**
1. Extrae el token del header `Authorization: Bearer <token>`
2. Busca el usuario en `users.json` con ese token
3. Si existe, añade `req.user` con los datos del usuario
4. Si no existe, devuelve error 401 Unauthorized

**Uso en rutas:**
```javascript
const { authenticate } = require('../middleware/authMiddleware');

// Ruta protegida
router.post('/api/parks', authenticate, async (req, res) => {
  // req.user está disponible aquí
  const userId = req.user.id;
  const userEmail = req.user.email;
});
```

### 🔒 Almacenamiento de Tokens

**Backend:** `data/users.json`
```json
{
  "users": [
    {
      "id": "uuid-1",
      "email": "user@example.com",
      "token": "unique-token-uuid",
      "created_at": "2024-01-15T10:00:00.000Z",
      "last_login": "2024-01-20T09:15:00.000Z"
    }
  ]
}
```

**Frontend:** localStorage
```javascript
// Guardar token
localStorage.setItem('parks_auth_token', token);
localStorage.setItem('parks_user', JSON.stringify(user));

// Leer token
const token = localStorage.getItem('parks_auth_token');
const user = JSON.parse(localStorage.getItem('parks_user'));

// Eliminar token (logout)
localStorage.removeItem('parks_auth_token');
localStorage.removeItem('parks_user');
```

### ⚠️ Consideraciones de Seguridad

**Limitaciones del sistema actual:**
- No hay contraseñas (autenticación solo por email)
- Tokens no expiran automáticamente
- No hay refresh tokens
- No hay recuperación de cuenta
- Tokens almacenados en texto plano

**Por qué es aceptable para un MVP:**
- Simplicidad de implementación
- Bajo riesgo (no hay datos sensibles)
- Rápido desarrollo y pruebas
- Facilita testing automatizado

**Mejoras futuras:**
- Implementar OAuth 2.0 / OpenID Connect
- Añadir contraseñas con bcrypt
- JWT con expiración
- Refresh tokens
- Autenticación de dos factores (2FA)

---

## Frontend - Componentes

### 📱 Aplicación Principal (app.js)

**Responsabilidades:**
- Inicialización de la aplicación
- Gestión de autenticación
- Coordinación de vistas
- Manejo de eventos globales
- Gestión del estado global

**Estado global:**
```javascript
const app = {
  currentView: 'list',      // 'list' o 'map'
  currentFilters: {},       // Filtros activos
  userLocation: null,       // { lat, lng }
  allParks: [],            // Parques cargados
  parkLocationMap: null,   // Instancia de Leaflet (modal añadir)
  parkMarker: null         // Marcador en mapa de añadir
};
```

**Métodos principales:**
- `init()` - Inicialización
- `loadParks(filters)` - Cargar parques con filtros
- `switchView(view)` - Cambiar entre lista/mapa
- `showParkDetail(parkId)` - Mostrar detalle de parque
- `showAddParkModal()` - Mostrar modal de añadir parque
- `submitPark(event)` - Crear nuevo parque
- `getCurrentLocation()` - Obtener geolocalización
- `applyFilters()` - Aplicar filtros de búsqueda

### 🎴 Tarjeta de Parque (parkCard.js)

**Función:** `createParkCard(park)`

Genera una tarjeta HTML para mostrar en la vista de lista.

**Elementos visuales:**
- Imagen principal (o placeholder)
- Nombre del parque
- Valoración con estrellas (★)
- Ubicación (ciudad, país)
- Distancia (si hay geolocalización)
- Elementos destacados (iconos)
- Botón "Ver Detalles"

**Ejemplo de salida:**
```html
<div class="park-card">
  <img src="..." alt="...">
  <div class="park-info">
    <h3>Parque Central</h3>
    <div class="rating">★★★★★ (4.5)</div>
    <p class="location">📍 Madrid, España</p>
    <p class="distance">📏 1.2 km</p>
    <div class="elements">
      🎠 Columpios | 🛝 Toboganes | 🏖️ Arenero
    </div>
    <button onclick="app.showParkDetail('park_001')">
      Ver Detalles
    </button>
  </div>
</div>
```

### 📄 Detalle de Parque (parkDetail.js)

**Función:** `renderParkDetail(parkId)`

Renderiza la vista completa de un parque en un modal.

**Secciones:**
1. **Header:** Nombre, ubicación, valoración
2. **Ubicación:** Dirección completa, mapa pequeño
3. **Horarios:** Schedule o "Abierto 24/7"
4. **Elementos:** Lista con checkmarks de elementos disponibles
5. **Servicios:** Lista de amenities
6. **Información adicional:** Superficie, condición, políticas
7. **Sistema de valoración:** Estrellas interactivas
8. **Comentarios:** Lista de comentarios con likes
9. **Formulario de comentario:** Para añadir nuevos comentarios

**Funcionalidades:**
- Cargar datos del parque y comentarios en paralelo
- Mostrar galería de fotos
- Sistema de valoración interactivo
- Likes en comentarios
- Añadir comentarios
- Fechas relativas ("Hace 2 días")

### 🗺️ Mapa Interactivo (map.js)

**Biblioteca:** Leaflet.js

**Funciones principales:**

#### `initMap()`
Inicializa el mapa con configuración por defecto.

```javascript
const map = L.map('map').setView([40.4168, -3.7038], 6);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
```

#### `loadParksOnMap(filters)`
Carga parques en el mapa con marcadores.

**Proceso:**
1. Limpiar marcadores anteriores
2. Obtener parques filtrados
3. Crear marcador por cada parque
4. Añadir popup con información básica
5. Centrar mapa en los parques

**Marcadores:**
- Icono verde personalizado (🏞️)
- Popup con nombre, valoración y botón "Ver detalles"
- Click abre modal de detalle

#### `showUserLocation(lat, lng)`
Muestra la ubicación del usuario en el mapa.

**Características:**
- Marcador azul especial
- Círculo de precisión
- Auto-centrado en la ubicación

### 🌐 Cliente API (api.js)

**Responsabilidades:**
- Comunicación HTTP con el backend
- Gestión de tokens de autenticación
- Manejo de errores HTTP
- Transformación de datos

**Configuración:**
```javascript
const API_BASE_URL = 'http://localhost:3001/api';
```

**Métodos de autenticación:**
```javascript
auth: {
  isAuthenticated() // Verifica si hay token
  getToken()        // Obtiene token de localStorage
  getUser()         // Obtiene usuario de localStorage
  setAuth(user)     // Guarda token y usuario
  clearAuth()       // Limpia autenticación
}
```

**Métodos de API:**
```javascript
// Autenticación
login(email)
verifyToken()
logout()

// Parques
getParks(filters)
getPark(id)
createPark(parkData)
updatePark(id, parkData)
deletePark(id)
ratePark(id, rating)

// Comentarios
getComments(parkId)
addComment(parkId, commentData)
updateComment(parkId, commentId, data)
deleteComment(parkId, commentId)
likeComment(parkId, commentId)
unlikeComment(parkId, commentId)

// Fotos
getPhotos(parkId)
uploadMainPhoto(parkId, file)
uploadGalleryPhoto(parkId, file)
deleteGalleryPhoto(parkId, filename)
```

**Manejo de errores:**
```javascript
async function makeRequest(url, options) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
```

---

## Sistema de Archivos

### 📁 Estructura de Almacenamiento

**Archivo:** `backend/utils/fileSystem.js`

**Ventajas del sistema de archivos:**
- ✅ Cero configuración de base de datos
- ✅ Fácil de inspeccionar y depurar
- ✅ Backups simples (copiar carpeta)
- ✅ Ideal para MVP y prototipos
- ✅ Compatible con Git

**Desventajas:**
- ❌ No escala bien (miles de registros)
- ❌ Sin transacciones ACID
- ❌ Búsquedas lentas sin índices
- ❌ Concurrencia limitada
- ❌ Sin relaciones complejas

### 🛠️ Funciones Principales

#### Operaciones de Parques

```javascript
// Leer índice maestro
async function readIndex()

// Escribir índice maestro
async function writeIndex(data)

// Leer un parque específico
async function readPark(parkId)

// Escribir/actualizar parque
async function writePark(parkId, parkData)

// Eliminar parque
async function deletePark(parkId)

// Leer todos los parques
async function readAllParks()

// Generar ID único para nuevo parque
async function generateParkId()
```

#### Operaciones de Comentarios

```javascript
// Leer comentarios de un parque
async function readComments(parkId)

// Escribir comentarios de un parque
async function writeComments(parkId, commentsData)
```

#### Operaciones de Usuarios

```javascript
// Leer todos los usuarios
async function readUsers()

// Escribir usuarios
async function writeUsers(usersData)

// Buscar usuario por email
async function findUserByEmail(email)

// Buscar usuario por token
async function findUserByToken(token)
```

### 📂 Rutas de Archivos

```javascript
const DATA_DIR = path.join(__dirname, '../data');
const PARKS_DIR = path.join(DATA_DIR, 'parks');
const PHOTOS_DIR = path.join(DATA_DIR, 'photos');
const COMMENTS_DIR = path.join(DATA_DIR, 'comments');
const INDEX_FILE = path.join(DATA_DIR, 'index.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
```

### 🔄 Inicialización

Al iniciar el servidor, se crean automáticamente:
```javascript
async function initializeDataDirectories() {
  // Crear directorios si no existen
  await fs.mkdir(PARKS_DIR, { recursive: true });
  await fs.mkdir(PHOTOS_DIR, { recursive: true });
  await fs.mkdir(COMMENTS_DIR, { recursive: true });

  // Crear index.json si no existe
  if (!await fileExists(INDEX_FILE)) {
    await fs.writeFile(INDEX_FILE, JSON.stringify({
      parks: [],
      lastId: 0
    }, null, 2));
  }

  // Crear users.json si no existe
  if (!await fileExists(USERS_FILE)) {
    await fs.writeFile(USERS_FILE, JSON.stringify({
      users: []
    }, null, 2));
  }
}
```

---

## Internacionalización (i18n)

### 🌐 Sistema de Traducción

**Archivo:** `frontend/src/services/i18n.js`

**Idiomas soportados:**
- `es` - Español (por defecto)
- `en` - English

### 🔧 Implementación

**Estructura de traducciones:**
```javascript
const translations = {
  es: {
    appName: 'Parks Social',
    addPark: 'Añadir Parque',
    logout: 'Salir',
    // ... 100+ traducciones
  },
  en: {
    appName: 'Parks Social',
    addPark: 'Add Park',
    logout: 'Logout',
    // ... 100+ traducciones
  }
};
```

**API del sistema i18n:**
```javascript
// Inicializar (detecta idioma del navegador)
i18n.init()

// Cambiar idioma
i18n.setLanguage('en')

// Traducir clave
i18n.t('addPark') // → 'Add Park' o 'Añadir Parque'

// Obtener idioma actual
i18n.getLanguage() // → 'es' o 'en'

// Obtener idiomas disponibles
i18n.getAvailableLanguages() // → ['es', 'en']
```

### 📝 Uso en HTML

**Atributo data-i18n:**
```html
<button data-i18n="addPark">Añadir Parque</button>
<h1 data-i18n="welcome">Bienvenido</h1>
```

**JavaScript aplica traducciones:**
```javascript
document.querySelectorAll('[data-i18n]').forEach(el => {
  const key = el.getAttribute('data-i18n');
  el.textContent = i18n.t(key);
});
```

### 💾 Persistencia del Idioma

```javascript
// Guardar en localStorage
localStorage.setItem('parks_language', 'en');

// Leer al iniciar
const savedLang = localStorage.getItem('parks_language');
```

### 🔄 Cambio de Idioma en Tiempo Real

```javascript
function changeLanguage(lang) {
  i18n.setLanguage(lang);
  // Recargar página para aplicar traducciones
  window.location.reload();
}
```

**Selector de idioma en UI:**
```html
<select id="languageSelector" onchange="changeLanguage(this.value)">
  <option value="es">🇪🇸 Español</option>
  <option value="en">🇬🇧 English</option>
</select>
```

---

## Geolocalización

### 📍 API de Geolocalización del Navegador

**Obtener ubicación del usuario:**
```javascript
navigator.geolocation.getCurrentPosition(
  (position) => {
    const lat = position.coords.latitude;
    const lng = position.coords.longitude;
    const accuracy = position.coords.accuracy; // metros

    // Usar ubicación
    app.userLocation = { lat, lng };
  },
  (error) => {
    console.error('Error:', error.message);
    // PERMISSION_DENIED, POSITION_UNAVAILABLE, TIMEOUT
  },
  {
    enableHighAccuracy: true,  // GPS si está disponible
    timeout: 10000,            // 10 segundos
    maximumAge: 300000         // Cache de 5 minutos
  }
);
```

### 📏 Cálculos Geográficos

**Biblioteca:** geolib (backend)

**Archivo:** `backend/utils/geoUtils.js`

#### Calcular distancia entre dos puntos

```javascript
const { getDistance } = require('geolib');

const distance = getDistance(
  { latitude: 40.4168, longitude: -3.7038 },  // Madrid
  { latitude: 41.3851, longitude: 2.1734 }    // Barcelona
);
// → 504633 (metros)
```

#### Filtrar parques por radio

```javascript
function filterParksByRadius(parks, center, radiusInMeters) {
  return parks.filter(park => {
    const distance = getDistance(
      center,
      park.location.coordinates
    );
    return distance <= radiusInMeters;
  }).map(park => ({
    ...park,
    distance // Añadir distancia calculada
  }));
}
```

#### Ordenar parques por distancia

```javascript
function sortParksByDistance(parks, center) {
  return parks.map(park => ({
    ...park,
    distance: getDistance(center, park.location.coordinates)
  })).sort((a, b) => a.distance - b.distance);
}
```

### 🗺️ Integración con Leaflet

**Mostrar ubicación del usuario:**
```javascript
function showUserLocation(lat, lng) {
  // Marcador azul
  L.marker([lat, lng], {
    icon: L.icon({
      iconUrl: 'user-location-icon.png',
      iconSize: [25, 25]
    })
  }).addTo(map);

  // Círculo de precisión (100m)
  L.circle([lat, lng], {
    radius: 100,
    color: 'blue',
    fillOpacity: 0.1
  }).addTo(map);

  // Centrar mapa
  map.setView([lat, lng], 14);
}
```

### 🎯 Búsqueda por Proximidad

**Flujo completo:**
1. Usuario hace clic en "Cerca de mí"
2. Frontend solicita permisos de geolocalización
3. Obtiene coordenadas del usuario
4. Envía request con `lat`, `lng`, `radius`
5. Backend filtra parques dentro del radio
6. Backend ordena por distancia
7. Frontend muestra resultados con distancia

**Ejemplo de request:**
```javascript
const filters = {
  lat: 40.4168,
  lng: -3.7038,
  radius: 5 // km
};

const response = await api.getParks(filters);
// Parques ordenados por distancia, máximo 5km
```

---

## Flujos de Usuario

### 🔐 Flujo de Autenticación

```
1. Usuario abre la aplicación
   ↓
2. ¿Hay token en localStorage?
   ├─ SÍ → Verificar token con backend
   │        ├─ Válido → Mostrar app
   │        └─ Inválido → Mostrar login
   └─ NO → Mostrar modal de login
           ↓
3. Usuario ingresa email
   ↓
4. Backend verifica/crea usuario y genera token
   ↓
5. Frontend guarda token en localStorage
   ↓
6. Cargar parques y mostrar app
```

### 🔍 Flujo de Búsqueda

```
1. Usuario ingresa texto en barra de búsqueda
   ↓
2. Usuario hace clic en "Buscar" o presiona Enter
   ↓
3. Frontend recopila filtros activos
   ├─ Texto de búsqueda
   ├─ Elementos seleccionados
   ├─ Servicios seleccionados
   ├─ Valoración mínima
   └─ Ubicación del usuario (si disponible)
   ↓
4. Request a /api/parks con query parameters
   ↓
5. Backend aplica filtros secuencialmente:
   ├─ Filtro de elementos
   ├─ Filtro de servicios
   ├─ Filtro de valoración
   ├─ Filtro de texto (nombre, ciudad, dirección)
   └─ Filtro de proximidad (si hay lat/lng)
   ↓
6. Backend ordena resultados (si se especificó)
   ↓
7. Backend pagina resultados
   ↓
8. Frontend renderiza parques
   ├─ Vista lista → Tarjetas
   └─ Vista mapa → Marcadores
```

### ➕ Flujo de Añadir Parque

```
1. Usuario hace clic en "Añadir Parque"
   ↓
2. ¿Usuario autenticado?
   ├─ NO → Mostrar modal de login
   └─ SÍ → Continuar
       ↓
3. Mostrar modal con formulario
   ├─ Inicializar mapa de selección
   └─ Centrar en ubicación del usuario (si disponible)
       ↓
4. Usuario rellena formulario:
   ├─ Nombre, dirección, ciudad, país
   ├─ Selecciona ubicación en mapa (clic o arrastrar)
   ├─ Selecciona elementos (checkboxes)
   ├─ Selecciona servicios (checkboxes)
   ├─ Añade elementos personalizados (texto)
   ├─ Selecciona superficie y condición
   └─ Añade descripción (opcional)
       ↓
5. Usuario hace clic en "Añadir Parque"
   ↓
6. Frontend valida datos
   ├─ Campos requeridos
   └─ Coordenadas seleccionadas
       ↓
7. POST /api/parks con datos del parque
   ↓
8. Backend crea parque:
   ├─ Genera ID único (park_XXX)
   ├─ Añade metadatos (created_at, created_by)
   ├─ Guarda en park_XXX.json
   └─ Actualiza index.json
       ↓
9. Frontend recibe confirmación
   ├─ Cierra modal
   ├─ Muestra mensaje de éxito
   └─ Recarga lista de parques
```

### ⭐ Flujo de Valoración

```
1. Usuario abre detalle de parque
   ↓
2. Usuario hace clic en estrella (1-5)
   ↓
3. ¿Usuario autenticado?
   ├─ NO → Mostrar modal de login
   └─ SÍ → Continuar
       ↓
4. POST /api/parks/:id/rate con rating
   ↓
5. Backend calcula nuevo promedio:
   new_avg = (old_avg * old_count + new_rating) / (old_count + 1)
   ↓
6. Backend actualiza parque
   ↓
7. Frontend recibe parque actualizado
   ├─ Actualiza estrellas en modal
   ├─ Muestra mensaje de confirmación
   └─ Actualiza tarjeta en lista
```

### 💬 Flujo de Comentarios

```
1. Usuario abre detalle de parque
   ↓
2. Sistema carga comentarios en paralelo
   ↓
3. Usuario lee comentarios existentes
   ├─ Puede dar "me gusta" (requiere auth)
   └─ Ve fechas relativas ("Hace 2 días")
       ↓
4. Usuario decide comentar
   ↓
5. ¿Usuario autenticado?
   ├─ NO → Mostrar modal de login
   └─ SÍ → Continuar
       ↓
6. Usuario rellena formulario:
   ├─ Nombre
   └─ Texto del comentario
       ↓
7. POST /api/comments/:parkId
   ↓
8. Backend crea comentario:
   ├─ Genera ID único (UUID)
   ├─ Añade timestamp
   ├─ Inicializa likes en 0
   └─ Guarda en park_XXX_comments.json
       ↓
9. Frontend recibe confirmación
   ├─ Limpia formulario
   └─ Recarga comentarios (muestra nuevo primero)
```

### 🗺️ Flujo de Mapa

```
1. Usuario hace clic en botón "Mapa"
   ↓
2. Frontend cambia vista
   ├─ Oculta lista de tarjetas
   └─ Muestra contenedor de mapa
       ↓
3. ¿Mapa ya inicializado?
   ├─ NO → Inicializar Leaflet
   │        ├─ Crear mapa
   │        ├─ Añadir tiles de OpenStreetMap
   │        └─ Configurar eventos
   └─ SÍ → Reutilizar instancia
       ↓
4. Cargar parques en mapa
   ├─ Aplicar filtros actuales
   ├─ Request a /api/parks
   └─ Recibir parques
       ↓
5. Por cada parque:
   ├─ Crear marcador en coordenadas
   ├─ Añadir popup con info básica
   └─ Click en marcador → Abrir detalle
       ↓
6. ¿Usuario tiene geolocalización?
   ├─ SÍ → Mostrar marcador azul
   └─ NO → Solo mostrar parques
       ↓
7. Auto-ajustar zoom para mostrar todos los parques
```

---

## Decisiones de Diseño

### 🤔 ¿Por qué JSON en lugar de Base de Datos?

**Decisión:** Usar sistema de archivos JSON

**Razones:**
1. **Simplicidad:** Cero configuración, cero dependencias externas
2. **Prototipado rápido:** Perfecto para MVP
3. **Inspección fácil:** Abrir archivos y ver datos
4. **Portabilidad:** Copiar carpeta = backup completo
5. **Git-friendly:** Fácil de versionar y trackear cambios
6. **Bajo volumen:** <100 parques esperados en MVP

**Trade-offs aceptados:**
- ❌ No escala a miles de registros
- ❌ Búsquedas lineales (O(n))
- ❌ Sin transacciones
- ✅ Suficiente para demostración
- ✅ Migración futura a DB es directa

### 🤔 ¿Por qué Autenticación sin Contraseña?

**Decisión:** Login solo con email, sin contraseña

**Razones:**
1. **UX simplificada:** Menos fricción para usuarios
2. **No datos sensibles:** No hay información crítica
3. **Desarrollo rápido:** No gestionar hashing de passwords
4. **Testing fácil:** No crear cuentas complejas para tests
5. **MVP apropiado:** Suficiente para validar idea

**Trade-offs aceptados:**
- ❌ Cualquiera con acceso al email puede entrar
- ❌ No hay recuperación de cuenta
- ✅ Apropiado para red social de parques
- ✅ Migración futura a OAuth/JWT es posible

### 🤔 ¿Por qué JavaScript Vanilla en lugar de React/Vue?

**Decisión:** Frontend sin frameworks

**Razones:**
1. **Cero build tools:** No webpack, no compilación
2. **Carga rápida:** Sin megabytes de dependencias
3. **Aprendizaje:** Código más accesible
4. **Performance:** Menos overhead
5. **Simplicidad:** Menos abstracción = más claro

**Trade-offs aceptados:**
- ❌ Más código manual (sin componentes reutilizables)
- ❌ Sin reactivity automática
- ❌ Sin router de cliente
- ✅ Ideal para app pequeña
- ✅ Performance excelente

### 🤔 ¿Por qué Leaflet en lugar de Google Maps?

**Decisión:** Leaflet.js + OpenStreetMap

**Razones:**
1. **Gratis y open source:** Sin API keys ni límites
2. **Sin billing:** No riesgo de costos inesperados
3. **Ligero:** ~40KB gzipped vs >100KB de Google Maps
4. **Privacidad:** No tracking de Google
5. **Flexible:** Múltiples proveedores de tiles

**Trade-offs aceptados:**
- ❌ Menos features que Google Maps (sin Street View, 3D)
- ❌ UX ligeramente diferente a lo familiar
- ✅ Totalmente gratuito
- ✅ Suficiente para mostrar parques

### 🤔 ¿Por qué Express en lugar de Fastify/Koa?

**Decisión:** Express.js

**Razones:**
1. **Más popular:** Mayor comunidad y recursos
2. **Estable:** Probado en producción por años
3. **Middlewares:** Ecosistema enorme
4. **Documentación:** Excelente documentación
5. **Familiaridad:** Más desarrolladores lo conocen

**Trade-offs aceptados:**
- ❌ Ligeramente más lento que Fastify
- ❌ Callback-based (no async/await nativo)
- ✅ Ecosistema maduro
- ✅ Ideal para MVP

### 🤔 ¿Por qué No Usar TypeScript?

**Decisión:** JavaScript puro (ES6+)

**Razones:**
1. **Simplicidad:** Sin compilación, sin configuración
2. **Prototipado rápido:** Cambios inmediatos
3. **Accesibilidad:** Más fácil para contribuidores
4. **Menos boilerplate:** Menos código de tipos

**Trade-offs aceptados:**
- ❌ Sin type checking en desarrollo
- ❌ Sin autocomplete avanzado
- ❌ Más propenso a errores de tipos
- ✅ Tests compensan falta de tipos
- ✅ Migración futura es posible

---

## Seguridad

### 🔒 Medidas de Seguridad Implementadas

#### 1. CORS (Cross-Origin Resource Sharing)
```javascript
app.use(cors());
```
- Permite requests desde cualquier origen (OK para desarrollo)
- En producción: configurar origins específicos

#### 2. Validación de Entrada
```javascript
// Ejemplo: validación de rating
if (newRating < 1 || newRating > 5) {
  return res.status(400).json({ error: 'Rating debe estar entre 1 y 5' });
}
```
- Validación de tipos y rangos
- Previene valores inválidos

#### 3. Límite de Tamaño de Archivos
```javascript
const upload = multer({
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});
```
- Previene DoS por archivos grandes
- Protege espacio en disco

#### 4. Sanitización de Nombres de Archivos
```javascript
const safeFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
```
- Previene path traversal
- Evita caracteres peligrosos

#### 5. Autenticación en Rutas Sensibles
```javascript
router.post('/api/parks', authenticate, async (req, res) => {
  // Solo usuarios autenticados pueden crear parques
});
```

### ⚠️ Vulnerabilidades Conocidas (Aceptadas para MVP)

#### 1. Tokens sin Expiración
- **Riesgo:** Token robado es válido indefinidamente
- **Mitigación MVP:** Logout manual invalida token
- **Solución futura:** JWT con expiración

#### 2. No hay Rate Limiting
- **Riesgo:** Ataques de fuerza bruta
- **Mitigación MVP:** App de bajo perfil
- **Solución futura:** express-rate-limit

#### 3. No hay Sanitización de HTML en Comentarios
- **Riesgo:** XSS (Cross-Site Scripting)
- **Mitigación MVP:** textContent en lugar de innerHTML
- **Solución futura:** DOMPurify o similar

#### 4. No hay Verificación de Email
- **Riesgo:** Cualquiera puede usar cualquier email
- **Mitigación MVP:** No datos sensibles
- **Solución futura:** Email verification flow

#### 5. Tokens Almacenados en Texto Plano
- **Riesgo:** Lectura directa de users.json
- **Mitigación MVP:** Solo admin tiene acceso al servidor
- **Solución futura:** Hashing de tokens

### 🛡️ Mejoras de Seguridad Futuras

#### Corto Plazo
- [ ] Expiración de tokens (JWT)
- [ ] Rate limiting global
- [ ] Helmet.js para headers de seguridad
- [ ] Validación con Joi/Yup
- [ ] HTTPS en producción

#### Medio Plazo
- [ ] OAuth 2.0 (Google, Facebook)
- [ ] Contraseñas con bcrypt
- [ ] Refresh tokens
- [ ] CSRF protection
- [ ] Sanitización de inputs

#### Largo Plazo
- [ ] Autenticación de dos factores (2FA)
- [ ] Sistema de permisos granular
- [ ] Auditoría de acciones
- [ ] Encriptación de datos sensibles
- [ ] Web Application Firewall (WAF)

---

## Testing

### 🧪 Estrategia de Testing

**Framework:** Jest + Supertest

**Cobertura actual:** ~66% (statements, branches, functions, lines)

**Tipos de tests:**
1. **Tests de integración:** API endpoints completos
2. **Tests unitarios:** Funciones de utilidad
3. **Tests de autenticación:** Login, tokens, protección

### 📊 Tests Implementados (30 tests)

**Archivo:** `backend/__tests__/api.test.js`

#### Autenticación (5 tests)
```javascript
describe('Autenticación', () => {
  test('POST /api/auth/login - Login exitoso con email');
  test('POST /api/auth/login - Error sin email');
  test('GET /api/auth/verify - Token válido');
  test('GET /api/auth/verify - Token inválido');
  test('Rutas protegidas requieren autenticación');
});
```

#### CRUD de Parques (8 tests)
```javascript
describe('CRUD Parques', () => {
  test('GET /api/parks - Obtener todos los parques');
  test('GET /api/parks/:id - Obtener parque específico');
  test('POST /api/parks - Crear parque (autenticado)');
  test('POST /api/parks - Rechazar creación sin auth');
  test('PUT /api/parks/:id - Actualizar parque');
  test('DELETE /api/parks/:id - Eliminar parque');
  test('POST /api/parks/:id/rate - Valorar parque');
  test('POST /api/parks/:id/rate - Rechazar rating inválido');
});
```

#### Filtros y Búsqueda (7 tests)
```javascript
describe('Filtros', () => {
  test('Filtro por elementos (swings, slides)');
  test('Filtro por servicios (restrooms, parking)');
  test('Filtro por valoración mínima');
  test('Filtro por perros permitidos');
  test('Filtro por accesibilidad');
  test('Búsqueda por texto');
  test('Búsqueda por proximidad (lat, lng, radius)');
});
```

#### Comentarios (6 tests)
```javascript
describe('Comentarios', () => {
  test('GET /api/comments/:parkId - Obtener comentarios');
  test('POST /api/comments/:parkId - Añadir comentario');
  test('PUT /api/comments/:parkId/:commentId - Editar');
  test('DELETE /api/comments/:parkId/:commentId - Eliminar');
  test('POST .../like - Dar me gusta');
  test('POST .../unlike - Quitar me gusta');
});
```

#### Validación de Datos (4 tests)
```javascript
describe('Validación', () => {
  test('Crear parque sin campos requeridos');
  test('Rating fuera de rango (0 o 6)');
  test('Comentario sin autor o texto');
  test('ID de parque inexistente');
});
```

### 🚀 Ejecutar Tests

```bash
cd backend

# Ejecutar todos los tests
npm test

# Modo watch (desarrollo)
npm run test:watch

# Con cobertura detallada
npm test -- --coverage --verbose
```

### 📈 Reporte de Cobertura

```
-------------------------|---------|----------|---------|---------|
File                     | % Stmts | % Branch | % Funcs | % Lines |
-------------------------|---------|----------|---------|---------|
All files                |   66.23 |    58.33 |   68.75 |   66.23 |
 routes/                 |   75.00 |    65.00 |   80.00 |   75.00 |
  auth.js                |   85.71 |    70.00 |   90.00 |   85.71 |
  parks.js               |   72.50 |    63.64 |   77.78 |   72.50 |
  comments.js            |   68.42 |    60.00 |   71.43 |   68.42 |
  photos.js              |   55.00 |    40.00 |   60.00 |   55.00 |
 utils/                  |   58.33 |    50.00 |   60.00 |   58.33 |
  fileSystem.js          |   70.00 |    60.00 |   75.00 |   70.00 |
  geoUtils.js            |   45.00 |    35.00 |   50.00 |   45.00 |
  auth.js                |   60.00 |    55.00 |   55.56 |   60.00 |
-------------------------|---------|----------|---------|---------|
```

### ✅ Mejoras Futuras en Testing

- [ ] Tests de frontend (Jest + Testing Library)
- [ ] Tests E2E (Playwright/Cypress)
- [ ] Tests de performance
- [ ] Tests de carga (Artillery)
- [ ] Tests de seguridad (OWASP ZAP)
- [ ] Aumentar cobertura a >80%
- [ ] CI/CD con GitHub Actions

---

## Consideraciones de Performance

### ⚡ Optimizaciones Implementadas

#### 1. Carga de Datos Paralela
```javascript
// Cargar parque y comentarios en paralelo
const [park, comments] = await Promise.all([
  api.getPark(parkId),
  api.getComments(parkId)
]);
```

#### 2. Paginación de Resultados
```javascript
// Limitar resultados por página
GET /api/parks?page=1&limit=50
```
- Reduce payload de respuesta
- Mejora tiempo de carga inicial

#### 3. Cache de Geolocalización
```javascript
navigator.geolocation.getCurrentPosition(
  success,
  error,
  { maximumAge: 300000 } // Cache de 5 minutos
);
```

#### 4. Lazy Loading de Mapa
- Mapa solo se inicializa al cambiar a vista de mapa
- No se carga innecesariamente en vista de lista

#### 5. Imágenes Optimizadas
- Límite de 5MB por imagen
- Formatos aceptados: JPEG, PNG, GIF, WebP

### 📊 Métricas de Performance

**Tiempo de carga inicial:**
- HTML: ~2KB
- CSS: ~15KB
- JavaScript: ~30KB (sin minificar)
- Leaflet: ~40KB
- **Total:** ~90KB (sin imágenes)

**API Response Times:**
- GET /api/parks: 10-50ms (10 parques)
- GET /api/parks/:id: 5-15ms
- POST /api/parks: 15-30ms
- GET /api/comments/:parkId: 5-20ms

### 🚀 Optimizaciones Futuras

#### Corto Plazo
- [ ] Minificación de JS/CSS
- [ ] Gzip compression
- [ ] Lazy loading de imágenes
- [ ] Service Worker para cache
- [ ] CDN para assets estáticos

#### Medio Plazo
- [ ] IndexedDB para cache del cliente
- [ ] Compresión de imágenes automática
- [ ] Sprites de iconos
- [ ] Code splitting
- [ ] Tree shaking

#### Largo Plazo
- [ ] Server-Side Rendering (SSR)
- [ ] Prefetching de parques cercanos
- [ ] WebSockets para updates en tiempo real
- [ ] Progressive Web App (PWA)
- [ ] Optimización de base de datos (cuando se migre)

---

## Limitaciones y Mejoras Futuras

### ⚠️ Limitaciones del MVP

#### Técnicas
1. **Almacenamiento en archivos**
   - No escala a miles de registros
   - Búsquedas lineales lentas
   - Sin transacciones ACID

2. **Autenticación básica**
   - Sin contraseñas
   - Tokens sin expiración
   - Sin recuperación de cuenta

3. **Sin edición de parques desde UI**
   - API soporta PUT pero no hay UI
   - Solo se pueden crear, no modificar

4. **Sin moderación**
   - Contenido sin revisar
   - Posible spam o contenido inapropiado

5. **Sin notificaciones**
   - No avisos de nuevos comentarios
   - No avisos de parques cercanos

#### Funcionales
1. **Sin favoritos**
   - No se pueden guardar parques favoritos
   - No hay lista personalizada

2. **Sin perfil de usuario completo**
   - Solo email, sin avatar
   - Sin historial de contribuciones

3. **Sin compartir en redes sociales**
   - No integración con Facebook, Twitter, etc.

4. **Sin validación de ubicaciones**
   - No verifica que coordenadas sean válidas
   - Posibles parques en medio del océano

### 🔮 Roadmap de Mejoras

#### Fase 1: Mejoras Inmediatas (1-2 meses)
- [x] ~~Sistema de autenticación~~ ✅
- [x] ~~Internacionalización~~ ✅
- [x] ~~Testing automatizado~~ ✅
- [ ] Edición de parques desde UI
- [ ] Sistema de favoritos
- [ ] Subida de fotos desde interfaz
- [ ] Compartir en redes sociales

#### Fase 2: Escalabilidad (3-6 meses)
- [ ] Migración a MongoDB/PostgreSQL
- [ ] Autenticación OAuth 2.0
- [ ] Sistema de roles (admin, moderador, usuario)
- [ ] API de moderación de contenido
- [ ] Notificaciones push
- [ ] Perfil de usuario completo
- [ ] Más idiomas (FR, DE, PT)

#### Fase 3: Features Avanzadas (6-12 meses)
- [ ] App móvil nativa (React Native)
- [ ] Sistema de badges/gamificación
- [ ] Eventos en parques
- [ ] Chat entre usuarios
- [ ] Rutas sugeridas (múltiples parques)
- [ ] Integración con APIs de clima
- [ ] Recomendaciones con IA
- [ ] Verificación de parques por moderadores

#### Fase 4: Empresa (12+ meses)
- [ ] Cuentas premium
- [ ] API pública para desarrolladores
- [ ] Analytics dashboard
- [ ] Partnerships con municipalidades
- [ ] Sistema de reportes de mantenimiento
- [ ] Integración con Google Maps
- [ ] Accesibilidad mejorada (WCAG AAA)
- [ ] Multi-tenancy para ciudades

---

## Conclusión

Parks Social Network es un MVP funcional que demuestra:

✅ **Arquitectura clara:** Backend/Frontend separados, fácil de entender
✅ **Features completas:** CRUD, autenticación, búsqueda, mapa
✅ **Calidad:** Tests automatizados, código documentado
✅ **UX:** Interfaz intuitiva, responsive, multiidioma
✅ **Escalabilidad:** Diseñado para crecer (migración a DB, más features)

**Ideal para:**
- Demostración técnica
- Base para proyecto más grande
- Aprendizaje de arquitectura full-stack
- Portfolio de desarrollador

---

**Versión del documento:** 1.0
**Última actualización:** Enero 2025
**Autor:** Parks Social Network Team
