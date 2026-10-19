# Bharosa — role-based demo login + validated forms

The project has **two separate folders**:

- `frontend/`: React + Vite + React Router landing page, login popup and role dashboards.
- `backend/`: Node.js demo API using Zod for validation of all nine form submissions.

## Run locally (Node.js 18+)

**Terminal 1:**

```bash
cd backend
npm install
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

Every form uses **Zod (`zod`)** + **React Hook Form (`react-hook-form`)** with a small custom resolver (no Zod object schema). The frontend `frontend/src/validation/schemas.js` and backend `backend/src/schemas.js` contain identical individual Zod field validators and form definitions. The login role selector also uses its own `z.enum()` validator in `frontend/src/auth/loginSchema.js`.

- `z.string().trim().min().max()` for names, descriptions, and notes.
- `z.number().int().safe().min().max()` for IDs, budgets and prices, with strict digit-string conversion for browser inputs.
- `z.enum(...)` for categories, cities, statuses, reasons and availability.
- `z.boolean().refine(...)` for mandatory confirmation checkboxes.
- A plain JavaScript `validateForm()` function rejects unknown fields and validates each field using its own Zod rule; **no `z.object()` is used**.
- Zod's `safeParse` returns typed, trimmed data. Invalid fields display messages on blur/submission; the API validates independently and returns per-field errors.

Install npm dependencies in **both** `frontend/` and `backend/` before running. A valid submission is acknowledged, but is *not saved*.

Check backend with:

```bash
cd backend
npm test
```

You can also run `npm test` from the `frontend/` folder after installing its dependencies.

## Demo limitations — important

- The login popup is a **role selector for the demo**, not identity verification: there are **no passwords, account database, tokens or secure sessions**.
- Client-side route hiding **does not constitute access control**. The demo API is not authenticated and should **not be deployed publicly** for real account or admin use.
- Accepted forms return a confirmation but **do not change any database**. The tables still show sample data, not newly submitted records.
- To ship a production app, use a real authentication provider, server-authorized roles, persistent database, and ownership checks.

## Dependencies

- Frontend: `zod@^3.24.2`, `react-hook-form@^7.54.2` plus the original React/Vite/Bootstrap libraries (no `@hookform/resolvers` dependency needed).
- Backend: `zod@^3.24.2`.

`npm install` generates up-to-date lockfiles (`package-lock.json`) for each folder; an outdated frontend lockfile from before Zod was intentionally removed. To install from a fresh clone, run `npm install` in both folders.

## Explicit enum fields

All fixed-choice form fields now use **explicit `z.enum([...])` Zod schemas**.
See `frontend/src/validation/schemas.js` (and the matching `backend/src/schemas.js`).
For example, `status: enumField('New status', z.enum(['Verified', 'Pending', 'Suspended']))`.
`enumField` is only for dropdown metadata: `FormPage.jsx` uses its options to render
`<select>`, and both sides use that exact Zod enum for validation. Free-text fields
remain `z.string()`, numeric IDs and prices use `z.number()`, and checkboxes use
`z.boolean()`. `e.num` is not a Zod API; the correct fixed-choice API is `z.enum`.

## No `z.object()` validation structure

The latest version does **not** use `z.object()` anywhere. Form definitions remain
plain JavaScript configuration objects. `FIELD_SCHEMAS` maps each field name to
its own Zod rule (`z.string`, `z.number`, `z.enum`, `z.boolean`), and
`validateForm(action, payload)` handles required fields, unexpected keys,
conversion to typed data, and error messages.

`formResolver(action)` adapts the same validation result for React Hook Form.
The login popup uses `loginRoleSchema = z.enum(...)` and `loginResolver`.
The backend uses `validateForm()` for every API submission.
