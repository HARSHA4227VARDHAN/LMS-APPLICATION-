# LMS Scaffold — Student & Trainer Portal

A minimal, working scaffold for a class → project → module learning platform
with role-based (student / trainer) access control.

## Stack
- Frontend: React (Vite) + React Router
- Backend: Node.js + Express
- Database: PostgreSQL

## How it works
- One shared login page for both roles. The JWT returned on login carries
  the user's role, and the frontend routes/UI adapt accordingly.
- Flow: **Class → 5 Projects → 10 Modules each**. Module content is
  placeholder text for now — swap in real content later via the `modules`
  table (or build an admin editor on top of the same API).
- **Locking:** every project starts with `is_enabled = false`. Students can
  only open a project (and its modules) once a trainer flips it on. The
  toggle lives on the `projects` table itself, so enabling a project
  instantly unlocks it for **every** student — no per-student bookkeeping.
- Trainers see the exact same Class → Project → Module navigation as
  students, plus an enable/disable switch on each project card.

## Project structure
```
lms-project/
├── backend/
│   ├── schema.sql          # tables + seed data (Class 6, 5 projects, 10 modules each)
│   ├── .env.example
│   └── src/
│       ├── index.js        # Express app entry point
│       ├── db.js           # PostgreSQL connection pool
│       ├── seed.js         # creates demo student/trainer accounts
│       ├── middleware/auth.js
│       ├── controllers/    # auth, classes, projects, modules
│       └── routes/         # auth, classes, projects, modules
└── frontend/
    ├── .env.example
    └── src/
        ├── api/client.js       # axios instance with JWT attached
        ├── context/AuthContext.jsx
        ├── components/         # Navbar, ProtectedRoute
        └── pages/               # Login, ClassList, ProjectList, ModuleList, ModuleContent
```

## Setup

### 1. Database
Create a database and run the schema (also seeds Class 6 with 5 projects x
10 modules, first project pre-enabled):
```bash
createdb lms_db
psql -d lms_db -f backend/schema.sql
```

### 2. Backend
```bash
cd backend
cp .env.example .env      # edit DATABASE_URL / JWT_SECRET as needed
npm install
npm run seed               # creates demo accounts (see below)
npm run dev                 # starts on http://localhost:5000
```

**Demo accounts created by `npm run seed`:**
| Role    | Email             | Password    |
|---------|-------------------|-------------|
| Student | student@demo.com  | password123 |
| Trainer | trainer@demo.com  | password123 |

### 3. Frontend
```bash
cd frontend
cp .env.example .env      # points at http://localhost:5000/api by default
npm install
npm run dev                 # starts on http://localhost:5173
```

Open http://localhost:5173, log in as the trainer, enable a couple more
projects, then log in as the student in another browser/tab to see the
change reflected instantly.

## API summary
| Method | Route                          | Access          | Purpose                          |
|--------|---------------------------------|-----------------|-----------------------------------|
| POST   | /api/auth/login                 | public          | Log in, returns JWT               |
| POST   | /api/auth/register               | public          | Create a student/trainer account  |
| GET    | /api/classes                     | logged in       | List classes                      |
| GET    | /api/projects/class/:classId     | logged in       | List projects for a class         |
| PATCH  | /api/projects/:id/toggle         | trainer only    | Enable/disable a project          |
| GET    | /api/modules/project/:projectId  | logged in       | List modules (403 if locked + student) |
| GET    | /api/modules/:id                 | logged in       | Single module content             |

## Next steps to extend this
- Replace placeholder module `content` with real lessons (rich text, video, files).
- Add more classes beyond Class 6 (schema already supports it — just add rows).
- Add a trainer-only screen to create/edit projects and modules from the UI.
- Move the JWT from localStorage to an httpOnly cookie before going to production.
- Add pagination/search once the number of classes/projects grows.
