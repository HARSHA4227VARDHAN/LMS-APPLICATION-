# LMS – Learning Management System

A full-stack Learning Management System (LMS) that provides a class-to-project-to-module learning platform with role-based access control for students and trainers.

## Technology Stack

- **Frontend:** React, Vite, React Router
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT (JSON Web Tokens)

## Key Features

- Shared login system for students and trainers.
- Role-based authentication and access control.
- Class → Projects → Modules learning structure.
- Five projects per class and ten modules per project.
- Trainer-controlled project enable/disable functionality.
- Students can access only enabled projects.
- Dynamic project access for all students when enabled by a trainer.

## Project Structure

```text
lms-project/
├── backend/
│   ├── schema.sql
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── index.js
│       ├── db.js
│       ├── seed.js
│       ├── controllers/
│       ├── middleware/
│       └── routes/
├── frontend/
│   ├── .env.example
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── api/
│       ├── components/
│       ├── context/
│       └── pages/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Database Setup

Create a PostgreSQL database and execute the SQL schema:

```bash
createdb lms_db
psql -d lms_db -f backend/schema.sql
```

### 2. Backend Setup

```bash
cd backend
```

Create your `.env` file using `.env.example` and configure your database connection and JWT secret.

```bash
npm install
npm run seed
npm run dev
```

Backend default URL: `http://localhost:5000`

### 3. Frontend Setup

```bash
cd frontend
```

Create your `.env` file using `.env.example`.

```bash
npm install
npm run dev
```

Frontend default URL: `http://localhost:5173`

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Student | student@demo.com | password123 |
| Trainer | trainer@demo.com | password123 |

*Use demo credentials only in a local development environment.*

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/register` | Public |
| GET | `/api/classes` | Authenticated |
| GET | `/api/projects/class/:classId` | Authenticated |
| PATCH | `/api/projects/:id/toggle` | Trainer |
| GET | `/api/modules/project/:projectId` | Authenticated |
| GET | `/api/modules/:id` | Authenticated |

## Future Enhancements

- Add real learning materials, videos and documents.
- Support multiple classes.
- Add trainer-side project and module management.
- Improve authentication security.
- Add pagination and search functionality.

## Author

Developed as a full-stack web application project.