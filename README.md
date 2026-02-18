**Expense Tracker**

Simple expense tracker application with separate `backend` (Express + PostgreSQL) and `frontend` (React + Vite).

**Quick Overview**
- **Backend**: Express, Postgres, JWT auth. See [backend/server.js](backend/server.js#L1).
- **Frontend**: React + Vite. See [frontend/package.json](frontend/package.json#L1).

**Prerequisites**
- Node.js (v16+ recommended)
- npm or yarn
- PostgreSQL (local or managed)

**Clone & Install**
1. Clone repository:

```
git clone <repo-url>
cd expense-tracker
```

2. Install backend and frontend dependencies:

```
cd backend
npm install

cd ../frontend
npm install
```

**Database Configuration (required after cloning)**

This project expects a PostgreSQL database. The backend reads the connection string from the `DATABASE_URL` environment variable.

- Example local `DATABASE_URL` (replace credentials):

```
postgres://myuser:mypassword@localhost:5432/expense_tracker_db
```

- Create the database and run the migration SQL located at [backend/migrations/001_init.sql](backend/migrations/001_init.sql#L1):

```
-- create DB (example)
createdb expense_tracker_db

# run migrations with psql (replace connection string when needed)
psql "$DATABASE_URL" -f backend/migrations/001_init.sql
```

- Required backend env variables (put into [backend/.env](backend/.env#L1)):

```
DATABASE_URL=postgres://user:pass@host:port/dbname
JWT_SECRET=your_jwt_secret_here
JWT_EXPIRES_IN=1h          # optional
FRONTEND_ORIGIN=http://localhost:5173
PORT=4000
```

Notes:
- If you deploy to a host that requires SSL (e.g., certain managed DBs or Render), the backend already configures `pg` SSL behavior in [backend/db/index.js](backend/db/index.js#L1).
- The migration file includes example SQL for creating a DB role. Adjust permissions as needed.

**Run Locally**

1. Start backend (from `backend`):

```
npm run dev
```

2. Start frontend (from `frontend`):

```
npm run dev
```

The frontend Vite dev server typically runs at `http://localhost:5173`. The backend API runs at `http://localhost:4000` by default.

**API Routes**
- Auth: `/api/auth` — register/login (JWT returned on login)
- Expenses: `/api/expenses` — CRUD for user expenses

**Helpful Links / Files**
- Backend env: [backend/.env](backend/.env#L1)
- DB connection code: [backend/db/index.js](backend/db/index.js#L1)
- Migration: [backend/migrations/001_init.sql](backend/migrations/001_init.sql#L1)

**Next Steps / Tips**
- Create and secure a strong `JWT_SECRET` before deploying.
- When deploying, set `DATABASE_URL` and `FRONTEND_ORIGIN` in your host's environment settings.
- Consider running migrations automatically with your CI or deploy script.

---

If you'd like, I can:
- run the project locally to verify it starts, or
- create a sample `backend/.env.example` file and a small script to run migrations.
