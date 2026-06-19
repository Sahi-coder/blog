# Blog Platform — Backend

Node.js + Express + MySQL (Sequelize ORM) REST API with JWT authentication.

## Setup

1. **Install dependencies**
   ```bash
   cd backend
   npm install
   ```

2. **Configure environment**
   Copy `.env.example` to `.env` and fill in your MySQL credentials:
   ```bash
   cp .env.example .env
   ```

3. **Create the database**
   This creates the `blog_platform` database (or whatever name you set in `.env`) if it doesn't exist yet.
   ```bash
   npm run db:init
   ```

4. **Run the server**
   ```bash
   npm run dev    # with nodemon, auto-restarts on changes
   # or
   npm start
   ```
   Tables are auto-created/synced on startup (`sequelize.sync({ alter: true })`). The API runs at `http://localhost:5000`.

## API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | – | Register `{ username, email, password }` |
| POST | `/api/auth/login` | – | Login `{ email, password }` → returns JWT |
| GET | `/api/auth/me` | ✅ | Get current logged-in user |

### Posts
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/posts?page=&limit=&search=` | – | List posts (paginated, searchable) |
| GET | `/api/posts/:id` | – | Get a single post with comments |
| POST | `/api/posts` | ✅ | Create a post `{ title, content, excerpt?, coverImageUrl? }` |
| PUT | `/api/posts/:id` | ✅ (owner) | Update your own post |
| DELETE | `/api/posts/:id` | ✅ (owner) | Delete your own post |

### Comments (nested under a post)
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/posts/:postId/comments` | – | List comments on a post |
| POST | `/api/posts/:postId/comments` | ✅ | Add a comment `{ content }` |
| PUT | `/api/posts/:postId/comments/:id` | ✅ (owner) | Edit your own comment |
| DELETE | `/api/posts/:postId/comments/:id` | ✅ (owner) | Delete your own comment |

For protected routes, send the JWT as a header:
```
Authorization: Bearer <token>
```

## Notes
- Passwords are hashed with bcrypt before storage.
- `sequelize.sync({ alter: true })` is convenient for development but for production you'd typically switch to migrations.
