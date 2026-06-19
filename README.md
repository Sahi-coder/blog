# Marginal — Blog Platform with Comments

A full-stack blogging platform: **Node.js + Express + MySQL** REST API on the backend, **React** on the frontend, JWT authentication, and full CRUD for posts and comments.

```
blog-platform/
├── backend/     Express REST API (Sequelize + MySQL)
└── frontend/    React app (Vite)
```

## Quick start

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env        # set your MySQL credentials + a JWT_SECRET
npm run db:init             # creates the database
npm run dev                 # starts API at http://localhost:5000
```

You need a running MySQL server reachable with the credentials in `.env`. Tables are created automatically on first run.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env        # defaults to http://localhost:5000/api, change if needed
npm run dev                 # starts app at http://localhost:5173
```

Open `http://localhost:5173`, register an account, and start writing.

## Features

- **Auth**: register/login with bcrypt-hashed passwords, JWT issued on login, protected routes both client- and server-side
- **Posts**: create, edit, delete (only by the author), paginated + searchable index, auto-generated unique slugs
- **Comments**: add, edit, delete (only by the author), nested under each post, styled as "margin notes" alongside the post
- **REST API**: clean resource routes under `/api/auth`, `/api/posts`, `/api/posts/:postId/comments`
- **Validation**: server-side via `express-validator`, friendly error messages surfaced in the UI

See `backend/README.md` for the full API reference and `frontend/README.md` for the frontend structure.

## Tech stack

| Layer | Tech |
|---|---|
| Frontend | React 18, React Router, Axios, Vite |
| Backend | Node.js, Express, Sequelize ORM |
| Database | MySQL |
| Auth | JWT (jsonwebtoken) + bcryptjs |

## Next steps you could take

- Add image upload (e.g. via multer + S3) instead of pasting a cover image URL
- Add tags/categories and filter by them
- Add pagination to the comment list for very popular posts
- Switch `sequelize.sync({ alter: true })` to proper migrations before deploying
- Add rate limiting (`express-rate-limit`) on auth routes
