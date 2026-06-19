# Marginal — Blog Platform Frontend

React (Vite) frontend for the Blog Platform with Comments.

## Setup

```bash
cd frontend
npm install
cp .env.example .env   # point VITE_API_URL at your backend
npm run dev
```

Runs at `http://localhost:5173` by default and expects the backend API at `http://localhost:5000/api` (configurable in `.env`).

## What's inside

- `src/api/axios.js` — axios instance that auto-attaches the JWT from `localStorage`
- `src/context/AuthContext.jsx` — register/login/logout state, shared via React Context
- `src/components/PrivateRoute.jsx` — redirects to `/login` if not authenticated
- `src/pages/` — Home (post index), Login, Register, PostDetail, CreatePost, EditPost, MyPosts
- `src/styles/global.css` — design system (the "Marginal" editorial theme — comments render as margin notes next to each post)

## Pages & routes

| Route | Page | Auth required |
|---|---|---|
| `/` | Home (searchable, paginated post index) | – |
| `/login` | Sign in | – |
| `/register` | Create account | – |
| `/posts/:id` | Read a post + its comments | – |
| `/new-post` | Create a post | ✅ |
| `/posts/:id/edit` | Edit your own post | ✅ |
| `/my-posts` | List your own posts | ✅ |

## Build for production

```bash
npm run build
```
Outputs static files to `dist/`, which you can serve with any static host (or behind the same server as your API).
