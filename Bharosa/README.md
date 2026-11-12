# Bharosa — MongoDB CRUD (React + Express + Mongoose)

This version extends the uploaded Bharosa project while keeping **React Router, React Hook Form and Zod individual-field validators** (no `z.object()`). It uses the teacher-style **Axios → Express Routes → Controller → Mongoose → MongoDB** architecture.

## 1. Prepare MongoDB

Create a free MongoDB Atlas deployment (or use a local MongoDB server), create a database user, and allow your IP address in Atlas Network Access. Never share a real URI or commit it to Git.

Copy `backend/.env.example` to `backend/.env` and set:

```env
MONGO_URI=mongodb+srv://YOUR_USER:YOUR_URL_ENCODED_PASSWORD@YOUR_CLUSTER.mongodb.net/bharosa
PORT=4000
```

If using local MongoDB, set `MONGO_URI=mongodb://127.0.0.1:27017/bharosa` instead. For Atlas credentials containing special characters, URL-encode the password. `.env` is gitignored.

## 2. Run in VS Code (two terminals)

**Terminal 1 — backend:**

```powershell
cd backend
npm install
npm start
```

**Terminal 2 — frontend:**

```powershell
cd frontend
npm install
npm run dev
```

Open the **Local:** URL shown by Vite (typically `http://localhost:5173`). Do not open port 4000 as the website; port 4000 serves only the API.

`GET http://localhost:4000/api/health` confirms the server and database connection status. The server starts only after MongoDB connects and basic demo records are seeded.

## 3. Demo login accounts

| Role | Email | Password |
|---|---|---|
| Customer | `customer@bharosa.pk` | `customer123` |
| Seller | `seller@bharosa.pk` | `seller123` |
| Admin | `admin@bharosa.pk` | `admin123` |

These credentials live in `backend/src/session.js` (change them there **and** update the hints in `frontend/src/login/*Login.jsx` if needed). They are **development-only**. Logging in creates an in-memory session token. Restarting the backend invalidates all tokens, so log out and log in again after a restart. This is not production-grade account management.

## 4. Which form does what?

| Existing form | HTTP method | API | MongoDB result |
|---|---|---|---|
| Post Task | POST | `/api/tasks` | Creates Task with numeric ID |
| Update Task | PUT | `/api/tasks/:id` | Updates own Task budget/status/details |
| Cancel Task | DELETE | `/api/tasks/:id` | Deletes own Task after reason + confirmation |
| Add Service | POST | `/api/services` | Creates Service with numeric ID |
| Edit Service | PUT | `/api/services/:id` | Updates own Service price/availability/description |
| Remove Service | DELETE | `/api/services/:id` | Deletes own Service after reason + confirmation |
| Add Category | POST | `/api/categories` | Creates a new category |
| Edit Provider Status | PUT | `/api/users/:id/status` | Updates **seller** profile status/notes |
| Remove User | DELETE | `/api/users/:id` | Deletes demo user profile after confirmation |

All GET endpoints: `/api/tasks`, `/api/tasks/:id`, `/api/services`, `/api/services/:id`, `/api/categories`, `/api/categories/:id`, `/api/users`, `/api/users/:id` (role permissions apply). For admin categories, **View Records** also supports `PUT /api/categories/:id` and `DELETE /api/categories/:id`.

After login select **Forms → View saved records** (or **View records** in the header). The tables show IDs returned by MongoDB. Click **View** for a single-record GET request, **Edit** to open an existing update form, or **Delete** to open a confirmation form. Admin can edit/delete category records directly in View Records.

### Example: Seller CRUD

1. Login as Seller.
2. **Add service** → fill the fields → submit (POST).
3. Open **View records** → see the service ID (GET).
4. Click **Edit**; it automatically loads the record (GET single) and prefills the edit form; submit (PUT).
5. Click **Delete**, choose a reason, check confirmation, submit (DELETE).
6. Return to **View records**; the deleted item is gone (GET).

Customer has the same flow for tasks. Admin uses Categories, Seller Status, and demo User Profiles.

## 5. Relevant project files

- `frontend/src/forms/*.jsx` — existing nine React Hook Form components.
- `frontend/src/schemas.js` — frontend-only Zod field validators + `formResolver`.
- `frontend/src/api.js` — maps form action to POST, PUT, DELETE; exposes GET helpers and Bearer token.
- `frontend/src/pages/Records.jsx` — GET tables, detail viewer, edit and delete links; category PUT/DELETE.
- `frontend/src/hooks/` — category options via GET and edit-form prefilling via GET.
- `frontend/src/auth/AuthContext.jsx` — saves demo token per tab.
- `frontend/vite.config.js` — `/api` proxy to port 4000.
- `backend/src/server.js` — Express server, `/api/login`, MongoDB connection.
- `backend/Routes/productRoutes.js` — REST routes, role permissions.
- `backend/Controllers/productController.js` — create, read, update, delete database operations.
- `backend/models/models.js` — Mongoose Task, Service, Category, UserProfile, and Counter models.
- `backend/src/validation.js` — lightweight backend input checking (no Zod object schemas).
- `backend/src/session.js` — demo login accounts, in-memory Bearer sessions and role checks.

## 6. Important limitations

- This is a **teaching/demo application**, not secure production authentication: demo passwords are hardcoded, sessions live in server memory, and there's no user registration, password hashing, or real identity verification.
- Task and Service records are only viewable/editable by the demo account that created them. No public marketplace browsing was added.
- The Admin **User Profiles** are independent seeded demonstration records. Deleting a user profile **does not revoke the hardcoded demo login account**. Admin profile #3 is protected from deletion.
- User profiles are created only by the seed, because there is no Register User form. Existing nine form actions are unchanged.
- Initial default categories and three profiles are seeded **only when their collections are empty**. Changing a category name is blocked while records use it; deleting an in-use category is also blocked. This prevents broken references in the simple demo.
- The backend checks role permissions and fields, but it does not implement all production security controls.
- MongoDB/Atlas must be accessible for the app to work. No database credentials are included.

## 7. Tests

```powershell
cd backend
npm test
```

The pure input validation tests do not require a MongoDB connection. For a full end-to-end test, start a real MongoDB server and both application servers, then submit forms in your browser. Tests here do not exercise MongoDB operations.
