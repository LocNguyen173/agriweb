# AgriWeb

Vue 3 SPA for AgriWeb with an Express + MongoDB backend and Firebase Storage for media. The project is split into a frontend (root) and an API server (backend/).

## Prerequisites

- Node.js >= 18 and npm
- MongoDB instance (local or hosted)
- Firebase service account JSON (for Storage access)
- Gmail/App Password for sending contact emails

## Project Structure

- Frontend (root): Vue CLI app
- Backend (backend/): Express, MongoDB, Firebase Storage, Nodemailer

## Environment Variables

Create a `.env` file inside `backend/` (used by dotenv):

```env
MONGO_URI=mongodb://localhost:27017/agriweb
PORT=3000
JWT_SECRET=change-me

# Nodemailer
EMAIL_USER=your@gmail.com
EMAIL_PASS=app-password
LOGO_URL=https://path-to-logo.png

# Firebase service account (JSON string). If omitted, backend/config/serviceAccountKey.json is used in dev.
FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
```

Frontend uses the API base URL from `VUE_APP_API_URL`; it falls back to `http://localhost:3000` in development. Create `/.env` in the repo root if you want to override:

```env
VUE_APP_API_URL=http://localhost:3000
```

## Install Dependencies

```bash
# Frontend deps (root)
npm install

# Backend deps
cd backend && npm install
```

If you want hot reload for the backend, install nodemon globally or add it as a dev dependency.

## Run Locally

Terminal 1 – Backend API (defaults to http://localhost:3000):

```bash
cd backend
npm run dev    # uses nodemon
# or
npm start      # plain node
```

Terminal 2 – Frontend (defaults to http://localhost:8080):

```bash
npm run serve
```

## Build for Production (frontend)

```bash
npm run build
```

## Lint (frontend)

```bash
npm run lint
```

## Notes

- API routes are mounted under `/api` (see backend/app.js) and serve static assets from `/public`.
- Firebase service account resolution: if `FIREBASE_SERVICE_ACCOUNT` is set, it is parsed from the env; otherwise `backend/config/serviceAccountKey.json` is used.
- Axios requests include JWT from `localStorage.token` when present.
