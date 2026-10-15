# Bharosa — role-based demo login + validated forms

The project has **two separate folders**:

- `frontend/`: React + Vite + React Router landing page, login popup and role dashboards.
- `backend/`: dependency-free Node.js demo API which validates all nine form submissions.

## Run locally (Node.js 18+)

**Terminal 1:**

```bash
cd backend
npm start
```

**Terminal 2 (from the project root):**

```bash
cd frontend
npm install
npm run dev
```

Open the **Local URL** printed by Vite, normally http://localhost:5501 . The API listens on http://localhost:4000 and is proxied from the frontend at `/api`.

## Login and role permissions

1. Click **Login** in the top-right header.
2. Select **Admin**, **Customer**, or **Seller**, then click **Continue**.
3. You are taken to a dashboard with just that role's 3 forms and 1 table.
4. The header now displays a role dropdown with the same links and a **Logout / switch role** option.
5. Directly opening a page owned by another role shows an access message instead of that page.
6. Selected role is stored in **sessionStorage** for refreshes within that browser tab.

| Role | Forms | Table |
|------|-------|-------|
| Customer | Post task, Update task, Cancel task | My tasks |
| Seller | Add service, Edit service, Remove service | My services |
| Admin | Add category, Edit provider status, Remove user | All users |

The original URLs, homepage, Bootstrap style, and existing sample tables are preserved.

## Form validation

Every form has a named schema in `frontend/src/validation/schemas.js`, mirrored in `backend/src/schemas.js`, validating **string**, **integer**, **enum**, and **boolean** fields. Invalid input shows field errors, and the backend independently rejects invalid requests.

Check backend with:

```bash
cd backend
npm test
```

## Demo limitations — important

- The login popup is a **role selector for the demo**, not identity verification: there are **no passwords, account database, tokens or secure sessions**.
- Client-side route hiding **does not constitute access control**. The demo API is not authenticated and should **not be deployed publicly** for real account or admin use.
- Accepted forms return a confirmation but **do not change any database**. The tables still show sample data, not newly submitted records.
- To ship a production app, use a real authentication provider, server-authorized roles, persistent database, and ownership checks.
