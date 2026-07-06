# Live Demo Guide

This guide explains how to run a local live demo for AgriWeb with a Vue frontend and an Express backend.

## 1. Prerequisites

- Node.js 18 or newer.
- MongoDB Atlas or another MongoDB instance with a connection string.
- Firebase service account if you want to demo upload, Firestore, or Storage features.
- Email account with an app password if you want to demo the contact form email flow.

## 2. Create the environment file

Create `.env` from the example file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Update the important values:

- `MONGO_URI`: MongoDB connection string.
- `JWT_SECRET`: a long random secret. Do not commit it to git.
- `VUE_APP_API_URL`: backend URL. Use `http://localhost:3000` for local demo.
- `VUE_APP_USE_MOCK_DATA`: set to `true` for portfolio or recruiter previews without a backend.
- `VUE_APP_TINYMCE_API_KEY`: TinyMCE API key for the admin blog editor.
- `EMAIL_USER` and `EMAIL_PASS`: email address and app password for the contact form.
- `FIREBASE_SERVICE_ACCOUNT`: one-line Firebase service account JSON for production.
- `backend/config/serviceAccountKey.json`: local alternative to `FIREBASE_SERVICE_ACCOUNT`. This file is ignored by git.

Note: `.env` is ignored by git. `.env.example` should be committed so other developers know which variables are required.

## 3. Install dependencies

If `node_modules` is not available:

```bash
npm install
```

The backend also has its own `package.json`. If backend dependencies need to be installed separately:

```bash
cd backend
npm install
cd ..
```

## 4. Start the backend

From the project root:

```bash
npm run start
```

The backend runs on:

```text
http://localhost:3000
```

Quick check:

```text
http://localhost:3000/api/products/all
```

## 5. Start the frontend

Open a second terminal from the project root:

```bash
npm run serve
```

Vue CLI usually serves the app at:

```text
http://localhost:8080
```

If port 8080 is already in use, the terminal will show the new port.

## 6. Suggested demo flow

1. Open the home page and check the header and footer.
2. Open `/products` to show featured products, best-selling products, and product categories.
3. Click a product category, for example `/products/category/seeds`, to demo filtering, sorting, and price range controls.
4. Open `/blogs` to demo the blog list, category filter, search, and blog detail modal.
5. Open `/contact` to demo the contact form. Email variables must be configured to send real emails.
6. If an admin account is available, open the admin area to demo product, blog, and category management.

## 7. Mock data fallback

Products and blogs have mock fallback data in:

- `src/shared/mockData/products.js`
- `src/shared/mockData/blogs.js`

If the backend has no data or the API request fails, the frontend still displays mock data from local assets, so the demo does not show empty pages.

For Vercel preview deployments without backend environment variables, set:

```text
VUE_APP_USE_MOCK_DATA=true
```

When this flag is enabled, the products and blogs pages skip API calls and render mock data immediately. The main product, blog, and category read APIs also return mock data, which keeps public preview pages and admin list/dashboard views usable without waiting for backend requests to fail.

## 8. Common issues

- Frontend cannot call the API: check `VUE_APP_API_URL` and CORS in `backend/middlewares/enableCORS.js`.
- Backend cannot connect to MongoDB: check `MONGO_URI`, MongoDB Atlas IP allowlist, username, and password.
- Firebase service account error: use a valid `FIREBASE_SERVICE_ACCOUNT` or create `backend/config/serviceAccountKey.json`.
- Contact email is not sent: use an app password, not the regular email login password.
- Build shows asset size or Browserslist warnings: these are warnings and do not block the demo.

## 9. Production quick commands

Frontend build:

```bash
npm run build
```

Backend start:

```bash
cd backend
npm run start
```

For deployment, configure environment variables in the hosting provider instead of committing `.env`.
