# Smart Leads Dashboard

Smart Leads Dashboard is a production-style full-stack lead management system built with MongoDB, Express, React, and TypeScript. It includes JWT auth, role-based access, lead CRUD, filters, pagination, CSV export, responsive UI, dark mode, Docker support, and a cloud-ready MongoDB connection.

## Tech Stack

- Node.js 18+
- TypeScript 5.1+
- React 18
- Vite 5
- Express 4
- MongoDB 7 + Mongoose 7
- TanStack Query 5
- TanStack Table 8
- TailwindCSS 3

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer
- Docker 24 or newer
- Docker Compose v2

## Project Structure

- [client/](client/) — React frontend with auth, dashboard, and lead management UI
- [server/](server/) — Express API with auth, leads, dashboard stats, and CSV export
- [docker-compose.yml](docker-compose.yml) — Local multi-service orchestration for MongoDB, API, and client
- [config.md](config.md) — Original implementation requirements and product rules

## Environment Variables

### Server

Use [server/.env.example](server/.env.example) as the template.

- `PORT` — API port, default `5000`
- `MONGO_URI` — local MongoDB connection string
- `MONGO_CLOUD_URI` — MongoDB Atlas or other cloud connection string fallback
- `JWT_SECRET` — signing secret for JWTs
- `JWT_EXPIRES_IN` — token lifetime, default `7d`
- `NODE_ENV` — runtime mode

### Client

Use [client/.env.example](client/.env.example) as the template.

- `VITE_API_BASE_URL` — API base URL used by Axios and the Docker build

### Root Docker Compose

Use [.env.example](.env.example) for compose-time variables.

- `VITE_API_BASE_URL` — build-time API base URL injected into the client image

## Local Setup Without Docker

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

## Local Setup With Docker

1. Copy the example env files:

```bash
cp .env.example .env
cp server/.env.example server/.env
cp client/.env.example client/.env
```

2. Start the stack:

```bash
docker compose up --build
```

3. Open:

- Client: `http://localhost:3000`
- API: `http://localhost:5000`
- MongoDB: `mongodb://localhost:27017`

## API Reference

All JSON responses follow this envelope:

```json
{ "success": true, "data": {} }
```

Errors follow:

```json
{ "success": false, "message": "Error message" }
```

### Auth

#### `POST /api/auth/register`

Body:

```json
{ "name": "Jane", "email": "jane@example.com", "password": "secret123", "role": "sales" }
```

Sample response:

```json
{ "success": true, "data": { "token": "jwt", "user": { "id": "1", "name": "Jane", "email": "jane@example.com", "role": "sales" } } }
```

#### `POST /api/auth/login`

Body:

```json
{ "email": "jane@example.com", "password": "secret123" }
```

Sample response:

```json
{ "success": true, "data": { "token": "jwt", "user": { "id": "1", "name": "Jane", "email": "jane@example.com", "role": "sales" } } }
```

#### `GET /api/auth/me`

Auth: `Authorization: Bearer <token>`

Sample response:

```json
{ "success": true, "data": { "id": "1", "name": "Jane", "email": "jane@example.com", "role": "sales" } }
```

### Leads

All lead routes require auth.

#### `GET /api/leads`

Query params:

- `status` — `new | contacted | qualified | lost`
- `source` — `website | instagram | referral`
- `search` — case-insensitive name/email search
- `sort` — `latest | oldest`
- `page` — page number
- `limit` — page size

Sample response:

```json
{ "success": true, "data": { "leads": [], "totalCount": 0, "totalPages": 1, "currentPage": 1 } }
```

#### `GET /api/leads/stats`

Sample response:

```json
{ "success": true, "data": { "totalLeads": 0, "newLeads": 0, "qualifiedLeads": 0, "contactedLeads": 0, "lostLeads": 0, "websiteLeads": 0, "instagramLeads": 0, "referralLeads": 0, "recentLeads": [] } }
```

#### `GET /api/leads/:id`

Sample response:

```json
{ "success": true, "data": { "id": "1", "name": "Jane", "email": "jane@example.com", "status": "new", "source": "website", "createdAt": "2026-05-16T00:00:00.000Z" } }
```

#### `POST /api/leads`

Body:

```json
{ "name": "Jane", "email": "jane@example.com", "status": "new", "source": "website" }
```

#### `PUT /api/leads/:id`

Access: admin only

#### `DELETE /api/leads/:id`

Access: admin only

#### `GET /api/leads/export`

Access: admin only

Returns CSV with headers: `Name, Email, Status, Source, Created At`

## Folder Notes

### Server

- `src/config/` — database connection
- `src/constants/` — app constants
- `src/controllers/` — request handlers
- `src/middleware/` — auth, validation, and error handling
- `src/models/` — Mongoose models
- `src/routes/` — route registration
- `src/services/` — domain/business logic
- `src/types/` — TypeScript interfaces and ambient types
- `src/utils/` — token, hashing, query building, and CSV helpers

### Client

- `src/api/` — Axios instance and API wrappers
- `src/components/` — layout, dashboard, leads, and reusable UI primitives
- `src/constants/` — lead and role constants
- `src/context/` — auth context
- `src/hooks/` — reusable hooks such as debounce and filters
- `src/lib/` — query client, utilities, and schemas
- `src/pages/` — route-level pages
- `src/routes/` — route guards
- `src/types/` — shared TypeScript types
- `src/utils/` — formatting and download helpers

## Limitations and Trade-Offs

- Auth token is kept in memory only, so a full browser refresh requires signing in again.
- The UI layer uses lightweight in-repo primitives that mirror the shadcn style system rather than the full upstream package install.
- The dashboard uses server-derived aggregates instead of a dedicated analytics store.
- The CSV export is generated on the server from the filtered MongoDB query and downloads directly in the browser.
