# 🌳 Parks Social Network - MVP

A social network for children's playgrounds that allows families to discover, share, and rate parks worldwide.

**🌍 Supports Spanish & English** | **🔐 Email Authentication** | **✅ 30 Automated Tests**

> 📘 **[View Full Technical Design Document](./DESIGN.md)** - Architecture, data models, detailed API, design decisions, and more.

## 🚀 Concept & Key Functionalities

Parks Social Network is designed to help parents and caregivers find the perfect play spaces for children, leveraging community knowledge and precise location data.

### 🔍 Park Discovery
Multiple ways to find the ideal park for your children:

#### Proximity Search
- **GPS Geolocation**: Find nearby parks based on your current location.
- **Configurable Radius**: Search within a 1-50 km radius.
- **Calculated Distance**: See the exact distance to each park.
- **Automatic Sorting**: Nearest parks appear first.

#### Text Search
- **Global Search**: Look for parks in any city worldwide.
- **Indexed Fields**: Search by name, address, or city.
- **Partial Search**: You don't need the full name to find a match.
- **Case-Insensitive**: "madrid" = "Madrid" = "MADRID".

#### Advanced Filters
- **By Elements**: Swings, slides, sandbox, zipline, climbing structures, baby area, etc.
- **By Amenities**: Restrooms, parking, water fountain, accessibility, fencing, nearby cafes.
- **By Rating**: Filter by minimum rating (1-5 stars).
- **By Policies**: Dogs allowed, skating/bike areas.
- **Combinable**: Apply multiple filters simultaneously.
- **Persistent**: Filters remain active when switching between list and map views.

### 📝 Detailed Park Information
Each park includes exhaustive information to help you make informed decisions:

#### Play Elements
- ✅ Swings
- ✅ Slides
- ✅ Sandbox
- ✅ Water play
- ✅ Climbing structure
- ✅ Zipline
- ✅ Seesaw
- ✅ Baby area
- ✅ Picnic tables
- ✅ **Custom Elements**: Users can add unique elements (e.g., climbing wall, skate track).

#### Amenities & Comfort
- 🚰 Drinking water fountain
- 🚻 Public restrooms
- 🅿️ Available parking
- ♿ Wheelchair accessible
- 🔐 Fenced (safe for toddlers)
- ☕ Bar/cafe nearby
- 👀 Bar/cafe with a view of the play area
- 🛒 Supermarket nearby

#### Conditions & Characteristics
- **Surface**: Rubber, sand, grass, mixed.
- **Status**: Excellent, good, fair, needs maintenance.
- **Hours**: 24/7 or specific schedule.
- **Recommended Age**: Appropriate age range.
- **Policies**: Dogs allowed/prohibited, skates/bikes allowed.

#### Precise Geolocation
- Exact GPS coordinates.
- Full address.
- City and country.
- Map integration.

### 👥 Collaborative Social Network
Full social features for the community:

#### Rating System
- **5-Star Scale**: Standard and familiar rating system.
- **Dynamic Average**: Automatically calculated with each new rating.
- **Rating Counter**: Shows how many people have rated the park.
- **One Rating per Session**: Prevents spam.
- **Real-time Updates**: Changes reflected immediately.

#### Comment System
- **Unlimited Comments**: No restrictions per park.
- **Identified Author**: User's name is visible.
- **Timestamps**: Relative dates ("2 days ago", "Today", "Yesterday").
- **Editing**: Users can edit their own comments.
- **Deletion**: Users can delete their own comments.
- **Sorting**: Newest first.

#### "Like" System
- **Likes on Comments**: Upvote helpful comments.
- **Unlike**: Remove your like if you change your mind.
- **Visible Counter**: Number of likes displayed.
- **Social Proof**: Highlights the most useful comments.

#### Collaborative Photo Gallery
- **Main Photo**: Featured image of the park.
- **Gallery**: Multiple additional photos.
- **API Uploads**: Supports multipart/form-data.
- **Supported Formats**: JPEG, PNG, GIF, WebP.
- **Size Limit**: 5MB per image.
- **Organized Storage**: Sorted by park for easy management.

#### Park Contribution
- **Full Form**: All fields available for new entries.
- **Selection Map**: Click or drag a marker for exact location.
- **Automatic Location**: Option to use your current GPS position.
- **Data Validation**: Required fields and formats are verified.
- **Immediate Confirmation**: Park is visible instantly after creation.
- **Attribution**: Creator's email is saved (not shown publicly).

## 🎯 Use Cases

### As a Parent
1. I open the app and search for "parks near me".
2. I see a list sorted by distance.
3. I filter for "with sandbox" and "restrooms available".
4. I select the nearest park.
5. I read comments from other parents.
6. I see it has a water fountain and a shaded area.
7. I decide to go and later leave my own rating.

### As a City Visitor
1. I search for "parks in Barcelona".
2. I switch to the map view.
3. I explore different areas.
4. I read ratings and comments.
5. I find one with 4.8 stars near my hotel.
6. I see it allows dogs (important for me).
7. I mark it as a favorite (future feature).

### As a Contributor
1. I discover a new park not yet in the app.
2. I click "Add Park".
3. I take a photo.
4. I fill out the form with all details.
5. I check the elements it has.
6. I indicate it has parking and a water fountain.
7. I submit, and the park is added immediately.

## 🎨 User Interface & Design

### List View
Displays all parks in cards featuring:
- Main photo or placeholder.
- Name and rating.
- Location.
- Distance (if geolocation is active).
- Highlighted elements.

### Map View
Interactive map featuring:
- Markers for each park.
- Popup with basic info.
- Button to view details.
- User location marker.
- **Auto-zoom**: The map adjusts automatically to show all results.

### Responsive Design
The application is optimized for:
- 📱 Mobile (320px - 767px)
- 📱 Tablet (768px - 1023px)
- 💻 Desktop (1024px+)

## 🏗️ Technical Architecture

> 📘 **See detailed architecture in [DESIGN.md](./DESIGN.md#system-architecture)**

### Backend (Node.js + Express)
- **RESTful API**: Complete with all HTTP methods.
- **Authentication**: Custom middleware for token validation.
- **File-based System**: JSON storage (no database required - perfect for MVP).
- **Geolib**: Precise geographic calculations.
- **Testing**: 30+ automated tests using Jest and Supertest.

### Frontend (Vanilla JavaScript ES6+)
- **No Heavy Frameworks**: Fast loading, zero build time.
- **Modular Components**: Clean and maintainable structure.
- **State Management**: Centralized global state.
- **Leaflet.js**: Interactive maps with OpenStreetMap.

### Data Structure
- **/data**: Master index, users, and park/comment JSON files.
- **/photos**: Organized by park ID.
*Advantages:* Zero configuration, easy inspection, simple backups, and easy future migration to MongoDB/PostgreSQL.

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ installed.
- npm or yarn.

### Installation
1. **Clone the repo**
2. **Backend Setup**: `cd backend && npm install && npm start` (Runs on port 3001)
3. **Frontend Setup**: `cd frontend && npm install && npm start` (Runs on port 3000)

### First Access
Upon first opening the app, you will see a login modal. Enter your email to begin. The system will:
- Automatically generate an authentication token.
- Require no password.
- Save your session in localStorage.

## 🔐 Advanced Features

### Simple Authentication
Parks Social Network implements a simplified authentication system ideal for MVPs:
- **Email Login**: Quick access without passwords - perfect for reducing friction.
- **Token System**: Secure authentication using UUID tokens.
- **Route Protection**: Only authenticated users can add or modify content.
- **Persistence**: Session saved in the browser's localStorage.
- **Secure Logout**: Token invalidation on the server.

### 🌍 Internationalization (i18n)
Full translation system with multi-language support:
- **English & Spanish**: 100+ translations in both languages.
- **Language Toggle**: Real-time language switcher without reloading.
- **Auto-detection**: Detects browser language on first access.
- **Coverage**: UI, error messages, and validations are all translated.

## 🧪 Development & Testing

### Running Tests
```bash
cd backend
npm test
```
The **30 automated tests** cover: Authentication, Park CRUD, Ratings, Comments, Geolocation Search, Advanced Filters, and Data Validation.

### API Endpoints
> 📘 **[View full API documentation in DESIGN.md](./DESIGN.md#restful-api)**

**Summary:**
- `POST /api/auth/login` - Login/Register
- `GET /api/parks` - List parks (supports advanced filters)
- `POST /api/parks` - Create park 🔒
- `POST /api/parks/:id/rate` - Rate park 🔒
- `POST /api/comments/:parkId` - Add comment 🔒
- `POST /api/photos/:parkId/main` - Upload main photo 🔒

🔒 = Requires `Authorization: Bearer <token>` header.

## 🚧 MVP Limitations & Future Roadmap

### MVP Limitations
1. **File Storage**: Uses JSON files instead of a database.
2. **Basic Auth**: Email only, no passwords.
3. **No UI Editing**: Parks can currently only be created via UI (API supports PUT).
4. **No Moderation**: Content is currently unmoderated.

### Future Improvements
- [ ] UI-based editing for existing parks.
- [ ] Favorites system.
- [ ] Real database (MongoDB/PostgreSQL).
- [ ] User profiles with avatars.
- [ ] Native mobile app (React Native/Flutter).

## 📄 License & Contribution

**MIT License** - See LICENSE file for details.

### Contributing
1. Fork the project.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit changes (`git commit -m 'Add AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---
**Made with 💚 for the community of families looking for the best parks for their children.**

## 🌐 Despliegue

| Entorno | URL | Estado |
|---|---|---|
| Producción (frontend, Vercel) | _pendiente de primer deploy_ | 🚧 |
| Backend (API) | _pendiente — Express; migración a SQLite en curso; necesita host persistente o adaptación serverless_ | 🚧 |
| Desarrollo local | http://localhost:3000 (frontend, `npm run dev`) + http://localhost:3001 (API, `node server.js` tras `node seed.js`) | ✅ |

> Al desplegar, actualizar esta tabla con las URLs reales y configurar `VITE_API_URL` en el frontend.
