# 🌳 Parks Social Network - MVP

Red social de parques infantiles que permite a las familias descubrir, compartir y evaluar parques en todo el mundo.

**🌍 Soporta Español e Inglés** | **🔐 Autenticación por Email** | **✅ 30 Tests Automatizados**

> 📘 **[Ver Documento de Diseño Técnico Completo](./DESIGN.md)** - Arquitectura, modelos de datos, API detallada, decisiones de diseño y más.

## 📋 Características Principales

### 🔐 Autenticación Simple
Parks Social Network implementa un sistema de autenticación simplificado ideal para MVPs:

- **Login por email**: Acceso rápido sin contraseña - perfecto para reducir fricción de entrada
- **Sistema de tokens**: Autenticación segura con tokens UUID
- **Verificación de tokens**: Validación automática en cada sesión
- **Protección de rutas**: Solo usuarios autenticados pueden añadir/modificar contenido
- **Persistencia**: Sesión guardada en localStorage del navegador
- **Logout seguro**: Invalidación de tokens en el servidor

**Flujo de autenticación:**
```
1. Usuario ingresa email → 2. Backend genera token único → 3. Token guardado en cliente
→ 4. Requests incluyen token en header → 5. Middleware valida token
```

### 🌍 Internacionalización (i18n)
Sistema completo de traducción con soporte multiidioma:

- **Español e Inglés**: 100+ traducciones en ambos idiomas
- **Cambio de idioma**: Selector de idioma en tiempo real sin recargar
- **Detección automática**: Detecta el idioma del navegador al primer acceso
- **Persistencia**: Idioma seleccionado guardado en localStorage
- **Extensible**: Arquitectura preparada para añadir más idiomas (FR, DE, PT, etc.)
- **Cobertura completa**: UI, mensajes de error, validaciones, todo traducido

**Idiomas disponibles:**
- 🇪🇸 Español (por defecto)
- 🇬🇧 English

### 🔍 Descubrimiento de Parques
Múltiples formas de descubrir parques perfectos para tus hijos:

#### Búsqueda por Proximidad
- **Geolocalización GPS**: Encuentra parques cercanos usando tu ubicación actual
- **Radio configurable**: Busca en un radio de 1-50 km
- **Distancia calculada**: Ve la distancia exacta a cada parque
- **Ordenamiento automático**: Parques más cercanos aparecen primero

#### Búsqueda por Texto
- **Búsqueda global**: Busca parques en cualquier ciudad del mundo
- **Campos indexados**: Busca por nombre, dirección o ciudad
- **Búsqueda parcial**: No necesitas el nombre completo
- **Sin case-sensitive**: "madrid" = "Madrid" = "MADRID"

#### Visualización
- **Vista Lista**: Tarjetas con información resumida y fotos
- **Vista Mapa**: Mapa interactivo con Leaflet.js y OpenStreetMap
- **Marcadores personalizados**: Iconos verdes para parques, azul para tu ubicación
- **Popups informativos**: Click en marcador muestra info básica
- **Auto-zoom**: Mapa se ajusta automáticamente para mostrar todos los resultados

#### Filtros Avanzados
- **Por elementos**: Columpios, toboganes, arenero, tirolina, estructuras de escalada, zona bebés, etc.
- **Por servicios**: Baños, parking, fuente de agua, accesibilidad, vallado, cafés cercanos
- **Por valoración**: Filtra por valoración mínima (1-5 estrellas)
- **Por políticas**: Perros permitidos, zona de patinaje/bicicletas
- **Combinables**: Aplica múltiples filtros simultáneamente
- **Persistentes**: Filtros se mantienen al cambiar entre vista lista/mapa

### 📝 Información Detallada de Parques
Cada parque contiene información exhaustiva para tomar decisiones informadas:

#### Elementos de Juego
- ✅ Columpios (swings)
- ✅ Toboganes (slides)
- ✅ Arenero (sandbox)
- ✅ Zona de agua (water play)
- ✅ Estructura de escalada (climbing structure)
- ✅ Tirolina (zipline)
- ✅ Balancines (seesaw)
- ✅ Zona para bebés (baby area)
- ✅ Mesas de picnic (picnic tables)
- ✅ **Elementos personalizados**: Los usuarios pueden añadir elementos únicos (ej: rocódromo, pista de skate)

#### Servicios y Comodidades
- 🚰 Fuente de agua potable
- 🚻 Baños públicos
- 🅿️ Parking disponible
- ♿ Accesible para sillas de ruedas
- 🔐 Vallado (seguro para niños pequeños)
- ☕ Bar/café cerca
- 👀 Bar/café con vista a la zona de juegos
- 🛒 Supermercado cerca

#### Condiciones y Características
- **Superficie**: Caucho, arena, césped, mixto
- **Estado**: Excelente, bueno, regular, necesita mantenimiento
- **Horarios**: 24/7 o horario específico
- **Edad recomendada**: Rango de edades apropiado
- **Políticas**: Perros permitidos/prohibidos, patines/bicicletas permitidos

#### Geolocalización Precisa
- Coordenadas GPS exactas
- Dirección completa
- Ciudad y país
- Integración con mapas

### 👥 Red Social Colaborativa
Funcionalidades completas de red social para la comunidad:

#### Sistema de Valoraciones
- **Escala de 5 estrellas**: Sistema estándar y familiar
- **Promedio dinámico**: Calculado automáticamente con cada nueva valoración
- **Contador de valoraciones**: Muestra cuántas personas han valorado
- **Una valoración por sesión**: Previene spam
- **Actualización en tiempo real**: Cambios reflejados inmediatamente

#### Sistema de Comentarios
- **Comentarios ilimitados**: Sin restricciones por parque
- **Autor identificado**: Nombre del usuario visible
- **Timestamps**: Fechas relativas ("Hace 2 días", "Hoy", "Ayer")
- **Edición**: Los usuarios pueden editar sus propios comentarios
- **Eliminación**: Los usuarios pueden borrar sus comentarios
- **Ordenamiento**: Más recientes primero

#### Sistema de "Me Gusta"
- **Likes en comentarios**: Da "me gusta" a comentarios útiles
- **Unlike**: Quita el "me gusta" si cambias de opinión
- **Contador visible**: Número de likes mostrado
- **Social proof**: Comentarios más útiles destacan

#### Galería de Fotos Colaborativa
- **Foto principal**: Imagen destacada del parque
- **Galería**: Múltiples fotos adicionales
- **Subida desde API**: Formato multipart/form-data
- **Formatos soportados**: JPEG, PNG, GIF, WebP
- **Límite de tamaño**: 5MB por imagen
- **Almacenamiento organizado**: Por parque, fácil de gestionar

#### Contribución de Parques
- **Formulario completo**: Todos los campos disponibles
- **Mapa de selección**: Click o arrastrar marcador para ubicación exacta
- **Ubicación automática**: Opción de usar tu ubicación actual
- **Validación de datos**: Campos requeridos y formatos verificados
- **Confirmación inmediata**: Parque visible instantáneamente después de crear
- **Atribución**: Email del creador guardado (no mostrado públicamente)

## 🏗️ Arquitectura

> 📘 **Ver arquitectura detallada en [DESIGN.md](./DESIGN.md#arquitectura-del-sistema)**

### Backend (Node.js + Express)
**Stack tecnológico:**
- **Express 4.x**: Framework web minimalista y robusto
- **Multer**: Gestión profesional de subida de archivos multipart
- **Geolib**: Cálculos geográficos precisos (distancias, radios)
- **UUID**: Generación de IDs únicos y tokens seguros
- **CORS**: Habilitado para desarrollo cross-origin
- **Jest + Supertest**: Testing automatizado con 30+ tests

**Características:**
- ✅ API RESTful completa con todos los métodos HTTP
- ✅ Middleware de autenticación personalizado
- ✅ Sistema de archivos JSON (sin base de datos - perfecto para MVP)
- ✅ Manejo robusto de errores
- ✅ Validación de datos de entrada
- ✅ Estructura modular (routes, middleware, utils)
- ✅ Logging de operaciones

**Endpoints principales:**
```
POST   /api/auth/login          - Login/registro
GET    /api/auth/verify         - Verificar token
GET    /api/parks               - Listar parques (con filtros)
POST   /api/parks               - Crear parque 🔒
GET    /api/parks/:id           - Detalle de parque
PUT    /api/parks/:id           - Actualizar parque 🔒
DELETE /api/parks/:id           - Eliminar parque 🔒
POST   /api/parks/:id/rate      - Valorar parque 🔒
GET    /api/comments/:parkId    - Comentarios de parque
POST   /api/comments/:parkId    - Añadir comentario 🔒
POST   /api/photos/:parkId/main - Subir foto principal 🔒
```
🔒 = Requiere autenticación

### Frontend (JavaScript Vanilla ES6+)
**Stack tecnológico:**
- **HTML5**: Estructura semántica y accesible
- **CSS3**: Grid, Flexbox, Custom Properties, Animations
- **JavaScript ES6+**: Módulos, async/await, arrow functions, destructuring
- **Leaflet.js**: Mapas interactivos con OpenStreetMap
- **Fetch API**: Comunicación HTTP moderna
- **LocalStorage API**: Persistencia del lado del cliente

**Características:**
- ✅ Sin frameworks pesados (carga rápida, 0 build time)
- ✅ Diseño responsive mobile-first
- ✅ Sistema de componentes modular
- ✅ Gestión de estado global centralizada
- ✅ Manejo de eventos eficiente
- ✅ Sistema i18n personalizado (ES/EN)
- ✅ UX moderna con animaciones y transiciones

**Componentes principales:**
- `app.js`: Controlador principal y estado global
- `api.js`: Cliente HTTP con gestión de autenticación
- `i18n.js`: Sistema de internacionalización
- `parkCard.js`: Componente de tarjeta de parque
- `parkDetail.js`: Componente de detalle completo
- `map.js`: Integración con Leaflet

### Estructura de Datos
```
/data
  ├── index.json              → Índice maestro (lista de IDs, lastId)
  ├── users.json              → Usuarios y tokens de autenticación
  ├── /parks                  → Archivos JSON de parques
  │   ├── park_001.json       → Datos completos del parque
  │   ├── park_002.json
  │   └── ...
  ├── /comments               → Archivos JSON de comentarios
  │   ├── park_001_comments.json
  │   └── ...
  └── /photos                 → Imágenes organizadas por parque
      ├── /park_001
      │   ├── main.jpg        → Foto principal
      │   ├── gallery_1.jpg   → Galería
      │   └── gallery_2.jpg
      └── ...
```

**Ventajas del sistema de archivos:**
- ✅ Cero configuración (no instalar DB)
- ✅ Inspección fácil (abrir archivos y ver datos)
- ✅ Backups simples (copiar carpeta)
- ✅ Perfecto para MVP y demos
- ✅ Fácil migración futura a MongoDB/PostgreSQL

**Ver modelos de datos completos en [DESIGN.md](./DESIGN.md#modelos-de-datos)**

## 🚀 Instalación y Uso

### Requisitos Previos
- Node.js 14+ instalado
- npm o yarn

### 1. Clonar el Repositorio
```bash
cd app_park
```

### 2. Instalar Dependencias del Backend
```bash
cd backend
npm install
```

### 3. Iniciar el Backend
```bash
# Modo producción
npm start

# Modo desarrollo (con auto-reload usando nodemon)
npm run dev
```

El backend se ejecutará en `http://localhost:3001`

### 4. Instalar Dependencias del Frontend
```bash
cd ../frontend
npm install
```

### 5. Iniciar el Frontend
```bash
# Abre automáticamente el navegador
npm start

# Modo desarrollo (sin abrir navegador)
npm run dev
```

El frontend se ejecutará en `http://localhost:3000`

### 6. Primer Acceso
Al abrir la aplicación por primera vez, verás el modal de login. Ingresa tu email para comenzar. El sistema:
- Genera automáticamente un token de autenticación
- No requiere contraseña
- Guarda tu sesión en localStorage
- La base de datos inicia vacía - ¡sé el primero en añadir un parque!

## 🧪 Testing

### Ejecutar Tests
```bash
cd backend
npm test
```

El proyecto incluye **30 tests automatizados** que cubren:
- ✅ Autenticación (login, verificación de tokens)
- ✅ CRUD de parques (crear, leer, actualizar, eliminar)
- ✅ Sistema de valoraciones
- ✅ Comentarios y "me gusta"
- ✅ Búsqueda por geolocalización
- ✅ Filtros avanzados
- ✅ Validación de datos

**Cobertura de código:** ~66% (statements, branches, functions, lines)

### Modo Watch (desarrollo)
```bash
npm run test:watch
```

## 📡 API Endpoints

> 📘 **[Ver documentación completa de API en DESIGN.md](./DESIGN.md#api-restful)** - Incluye todos los endpoints, parámetros, respuestas, códigos de error y ejemplos detallados.

### Resumen de Endpoints

#### 🔐 Autenticación
```
POST   /api/auth/login    - Login/registro con email
GET    /api/auth/verify   - Verificar validez de token
```

#### 🏞️ Parques
```
GET    /api/parks              - Listar parques (soporta filtros avanzados)
GET    /api/parks/:id          - Obtener parque específico
POST   /api/parks         🔒   - Crear nuevo parque
PUT    /api/parks/:id     🔒   - Actualizar parque
DELETE /api/parks/:id     🔒   - Eliminar parque
POST   /api/parks/:id/rate 🔒  - Valorar parque (1-5 estrellas)
```

#### 💬 Comentarios
```
GET    /api/comments/:parkId                  - Listar comentarios
POST   /api/comments/:parkId             🔒   - Añadir comentario
PUT    /api/comments/:parkId/:commentId  🔒   - Editar comentario
DELETE /api/comments/:parkId/:commentId  🔒   - Eliminar comentario
POST   /api/comments/:parkId/:commentId/like   🔒 - Dar "me gusta"
POST   /api/comments/:parkId/:commentId/unlike 🔒 - Quitar "me gusta"
```

#### 📸 Fotos
```
GET    /api/photos/:parkId            - Obtener todas las fotos
POST   /api/photos/:parkId/main  🔒   - Subir foto principal
POST   /api/photos/:parkId/gallery 🔒 - Añadir a galería
DELETE /api/photos/:parkId/gallery/:filename 🔒 - Eliminar foto
```

🔒 = Requiere header `Authorization: Bearer <token>`

### Filtros Avanzados en GET `/api/parks`

**Parámetros soportados:**
```
?search=texto                 - Buscar por nombre/ciudad/dirección
&lat=40.4168&lng=-3.7038     - Coordenadas para búsqueda por proximidad
&radius=5                    - Radio en km (requiere lat/lng)
&elements=swings,slides      - Filtrar por elementos (AND lógico)
&amenities=restrooms,parking - Filtrar por servicios
&minRating=4                 - Valoración mínima (1-5)
&dogsAllowed=true           - Solo parques que permiten perros
&wheelchairAccessible=true  - Solo parques accesibles
&sortBy=rating|newest|name|distance - Ordenamiento
&page=1&limit=50            - Paginación
```

**Ejemplos de uso:**
```bash
# Parques con columpios y toboganes, cerca de una ubicación
curl "http://localhost:3001/api/parks?elements=swings,slides&lat=40.4168&lng=-3.7038&radius=5"

# Parques accesibles, con baños, valoración mínima 4
curl "http://localhost:3001/api/parks?wheelchairAccessible=true&amenities=restrooms&minRating=4"

# Buscar "central" en Madrid, ordenar por valoración
curl "http://localhost:3001/api/parks?search=central&sortBy=rating"
```

**Response típico:**
```json
{
  "total": 150,
  "page": 1,
  "limit": 50,
  "parks": [
    {
      "id": "park_001",
      "name": "Parque Central",
      "location": { /* ... */ },
      "rating": { "average": 4.5, "count": 23 },
      "elements": { "swings": true, "slides": true },
      "distance": 1234
    }
  ]
}
```

## 🎨 Interfaz de Usuario

### Vista Lista
Muestra todos los parques en tarjetas con:
- Foto principal o placeholder
- Nombre y valoración
- Ubicación
- Distancia (si hay geolocalización)
- Elementos destacados

### Vista Mapa
Mapa interactivo con:
- Marcadores para cada parque
- Popup con información básica
- Botón para ver detalles
- Marcador de ubicación del usuario

### Detalle de Parque
Página completa con:
- Título y valoración
- Ubicación y horarios
- Lista completa de elementos
- Servicios disponibles
- Información adicional
- Sistema de valoración
- Formulario de comentarios
- Lista de comentarios con "me gusta"

### Formulario Añadir Parque
Formulario completo con:
- Información básica (nombre, dirección, coordenadas)
- Selección de elementos
- Selección de servicios
- Información adicional
- Validación de campos

## 🎯 Casos de Uso

### Como Padre/Madre
1. Abro la app y busco "parques cerca de mí"
2. Veo una lista ordenada por distancia
3. Filtro por "con arenero" y "baños disponibles"
4. Selecciono el parque más cercano
5. Leo comentarios de otros padres
6. Veo que tiene fuente de agua y zona de sombra
7. Decido ir y luego dejo mi valoración

### Como Visitante de una Ciudad
1. Busco "parques en Barcelona"
2. Cambio a vista de mapa
3. Exploro diferentes zonas
4. Leo valoraciones y comentarios
5. Encuentro uno con 4.8 estrellas cerca del hotel
6. Veo que permite perros (importante para mí)
7. Marco como favorito (funcionalidad futura)

### Como Contribuidor
1. Descubro un parque nuevo que no está en la app
2. Click en "Añadir Parque"
3. Tomo una foto
4. Relleno el formulario con todos los detalles
5. Marco los elementos que tiene
6. Indico que tiene parking y fuente de agua
7. Envío y el parque se añade inmediatamente

## 🔧 Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **Multer** - Subida de archivos
- **Geolib** - Cálculos geográficos
- **UUID** - Generación de IDs únicos y tokens
- **CORS** - Cross-Origin Resource Sharing
- **Jest** - Framework de testing
- **Supertest** - Testing de APIs HTTP
- **Nodemon** - Auto-reload en desarrollo

### Frontend
- **HTML5** - Estructura
- **CSS3** - Estilos (Grid, Flexbox)
- **JavaScript ES6+** - Lógica de aplicación
- **Leaflet** - Mapas interactivos
- **Fetch API** - Peticiones HTTP
- **i18n personalizado** - Sistema de internacionalización (ES/EN)
- **LocalStorage API** - Persistencia de sesión y preferencias

## 📱 Diseño Responsive

La aplicación está optimizada para:
- 📱 Móviles (320px - 767px)
- 📱 Tablets (768px - 1023px)
- 💻 Desktop (1024px+)

Características responsive:
- Menú adaptativo
- Grid flexible de tarjetas
- Formularios de una columna en móvil
- Mapa con altura ajustable
- Botones y textos legibles en todos los tamaños

## 🚧 Limitaciones del MVP

Este es un MVP (Minimum Viable Product) con algunas limitaciones:

1. **Almacenamiento en archivos**: Todo se almacena en archivos JSON (no base de datos)
2. **Autenticación básica**: Solo email sin contraseña (adecuado para MVP)
3. **Sin validación de coordenadas**: No verifica que las coordenadas sean válidas
4. **Sin edición de parques desde UI**: Solo se pueden crear (la API soporta PUT)
5. **Sin favoritos**: No se pueden marcar parques como favoritos
6. **Sin notificaciones**: No hay sistema de notificaciones
7. **Sin moderación**: No hay sistema de moderación de contenidos
8. **Sin recuperación de cuenta**: Si pierdes tu token, pierdes acceso a tu cuenta

## 🔮 Futuras Mejoras

### Corto Plazo
- [x] ~~Sistema de autenticación~~ ✅ **Completado**
- [x] ~~Internacionalización (ES/EN)~~ ✅ **Completado**
- [x] ~~Testing automatizado~~ ✅ **Completado**
- [ ] Edición de parques existentes desde UI
- [ ] Sistema de favoritos
- [ ] Compartir parques en redes sociales
- [ ] Subida de fotos desde la interfaz
- [ ] Recuperación de contraseña/token por email

### Medio Plazo
- [ ] Base de datos real (MongoDB/PostgreSQL)
- [ ] Sistema de reportes/moderación
- [ ] Notificaciones push
- [ ] Perfil de usuario completo con avatar
- [ ] Historial de parques visitados
- [ ] Rutas sugeridas con múltiples parques
- [ ] Tests de frontend (Jest + Testing Library)
- [ ] Más idiomas (Francés, Alemán, Portugués)

### Largo Plazo
- [ ] App móvil nativa (React Native/Flutter)
- [ ] Verificación de parques por moderadores
- [ ] Sistema de badges/gamificación
- [ ] Eventos en parques (meetups, actividades)
- [ ] Chat entre usuarios
- [ ] Integración con APIs de clima
- [ ] Recomendaciones personalizadas con IA
- [ ] Accesibilidad mejorada (WCAG AAA)

## 📄 Licencia

MIT License - Ver archivo LICENSE para más detalles

## 👥 Contribuir

Este es un proyecto MVP de demostración. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para preguntas o problemas:
- Abre un issue en GitHub
- Revisa la documentación de la API
- Consulta los ejemplos de código

---

**Hecho con 💚 para la comunidad de familias que buscan los mejores parques para sus hijos**
