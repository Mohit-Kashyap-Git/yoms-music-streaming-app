# Music Streaming (Spotify-like) Backend

Tech stack:
- Node.js + Express
- MongoDB + Mongoose
- JWT authentication, bcrypt password hashing
- Role-based access control (user/admin)

## Folder Structure
```
music-streaming/
│
├── models/
├── routes/
├── controllers/
├── middleware/
├── public/
│   └── audio/
├── views/
├── tests/
├── server.js
├── package.json
```

## Getting Started
1. Install dependencies: `npm install` (this also installs `dotenv` which is used to load `.env`).
2. Copy `.env.example` to a new `.env` file and fill in the values (at minimum `MONGODB_URI` and `JWT_SECRET`).
3. Run the server: `npm run dev` (requires nodemon).
4. API endpoints are under `/api/*` as defined in routes (e.g. `/api/songs`).

### Dashboard changes
- dashboard view now loads song metadata from the database. If the collection is empty, the server will automatically fall back to scanning `public/audio` for `.mp3` files.
- playlists created by a user are fetched and displayed both server‑side and via client scripting.
- client script (`/public/js/dashboard.js`) populates the song list, supports search, and implements play/pause/next/previous controls.
- new playlist modal allows users to pick songs from the library and specify a custom cover photo URL.

> **Tip:** add `.env` and `node_modules/` to your `.gitignore` so sensitive data and packages aren’t committed.

## Features (to be implemented)
- User registration/login with JWT
- Song playback with tracking
- Playlist creation/management
- Feedback submission
- Admin dashboard with statistics

Tests skeletons are in `tests/` – add Mocha/Chai or Jest tests as needed.
