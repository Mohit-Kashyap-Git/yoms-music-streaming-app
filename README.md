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
2. Run the server: `npm run dev` (requires nodemon).
3. API endpoints are under `/api/*` as defined in routes (e.g. `/api/songs`).

