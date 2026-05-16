# Smart Leads Dashboard

Smart Leads Dashboard is a full-stack lead management app with JWT auth, role-based access, lead CRUD, dashboard stats, CSV export, responsive UI, dark mode, and Docker support.

## Stack

- Frontend: React 18, TypeScript, Vite, TanStack Query, TanStack Table, TailwindCSS
- Backend: Node.js, Express, TypeScript, MongoDB, Mongoose, JWT, bcrypt, Zod
- Tooling: Docker, Docker Compose

## Run Locally

### Server

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

### Client

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

## Run With Docker

```bash
cp .env.example .env
cp server/.env.example server/.env
cp client/.env.example client/.env
docker compose up --build
```

## Environment

- `server/.env.example` — `PORT`, `MONGO_URI`, `MONGO_CLOUD_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `NODE_ENV`
- `client/.env.example` — `VITE_API_BASE_URL`
- `.env.example` — `VITE_API_BASE_URL` for Docker Compose builds

## Main Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/leads`
- `GET /api/leads/:id`
- `POST /api/leads`
- `PUT /api/leads/:id`
- `DELETE /api/leads/:id`
- `GET /api/leads/export`
- `GET /api/leads/stats`

## Notes

- Tokens are kept in memory on the client.
- The app supports local MongoDB and cloud MongoDB through environment variables.
- The UI is responsive and uses a lightweight in-repo component layer styled to match the design system.
