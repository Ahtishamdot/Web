# Bharosa — React Frontend + Node.js Backend

This project keeps the original Bharosa landing page and covers **all nine CRUD forms** with shared, typed field schemas, live client-side error messages and server-side validation. Tables now read from the demo backend and refresh after successful submissions.

## Folder structure

```text
Bharosa/
├── frontend/                    React 18 + Vite + Bootstrap UI
│   ├── src/forms/               Nine form entry points, shared ValidatedForm component
│   ├── src/forms/formConfigs.js  Labels, input types, select lists and API routes
│   ├── src/hooks/               Data-fetching hook
│   ├── src/tables/              API-driven tables
│   └── vite.config.js           API proxy and shared contract import
├── backend/                     Native Node.js HTTP API (no external dependencies)
│   ├── shared/schemas.js        One canonical schema + validation implementation
│   ├── src/server.js            REST API, demo in-memory data and 9 mutation routes
│   └── test/                    Schema and API integration tests
└── README.md
```

## Setup

Install **Node.js 20 or later**. Open **two terminals**.

**Terminal 1 — backend:**

```bash
cd backend
npm start
```

The API runs at `http://localhost:4000`, e.g. `http://localhost:4000/api/health`.

**Terminal 2 — frontend:**

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5501`. Vite forwards `/api` requests to the backend. The backend does not need `npm install` because it uses Node.js built-in modules only. Run both terminals together.

## Validation design

`backend/shared/schemas.js` is the single canonical validation source imported by **both** the backend and frontend using Vite's `@contracts` alias. Each form schema specifies its properties, required fields, and prohibits unknown keys. Supported rules include:

- `string`: trimmed; required minimum and maximum lengths. Category names remain strings because the admin can add new categories. The backend separately verifies that selected categories exist.
- `integer`: positive **safe integers** for task/service/provider/user IDs, prices and budgets; budgets and prices must be between Rs 1 and Rs 100,000,000. The frontend converts number-input strings to actual JSON numbers, but the server explicitly rejects numeric strings, floating-point values and non-finite numbers.
- `enum` (on strings): fixed allowed values for cities, availability, statuses and action reasons.
- `boolean` with `const: true`: required destructive-action confirmation. A mere string `"true"` is rejected.
- `format: emoji`: category icon must contain an emoji.

Blank, whitespace-only, too-short, too-long, out-of-range, non-emoji, unknown-enum and unexpected-field submissions are rejected with per-field messages. Each form shows accessible errors and submission feedback; a backend error is never reported as a success.

## API endpoints

| Action | Method | Endpoint |
| --- | --- | --- |
| List tasks | GET | `/api/tasks` |
| Post task | POST | `/api/tasks` |
| Update task | PATCH | `/api/tasks/update` |
| Cancel task | POST | `/api/tasks/cancel` |
| List services | GET | `/api/services` |
| Add service | POST | `/api/services` |
| Edit service | PATCH | `/api/services/update` |
| Remove service | POST | `/api/services/remove` |
| List categories | GET | `/api/categories` |
| Add category | POST | `/api/categories` |
| List users | GET | `/api/users` |
| Edit provider status | PATCH | `/api/providers/status` |
| Remove user | POST | `/api/users/remove` |
| Health check | GET | `/api/health` |

Example:

```bash
curl -X POST http://localhost:4000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Fix kitchen tap","category":"Plumbers","city":"Abbottabad","budget":1500,"details":"Please repair my leaking kitchen tap."}'
```

## Run automated tests

```bash
cd backend
npm test
```

## Important demo limitations

This is a functional **demo backend**, not a production system: data is stored in memory and resets when the backend is restarted. Login, permissions/role-based authorization, ownership checks, database persistence, rate limiting and real identity verification are **not implemented**. The admin and destructive API routes are therefore intended only for local development—do **not** expose this server publicly until authentication, authorization, persistent storage and security controls are added.

The original ZIP included prebuilt `dist/` files. They were left out because they reflect the old, unvalidated version. Rebuild the frontend with `npm run build` after installing dependencies.
