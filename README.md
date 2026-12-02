# Secure Note-Taking Application

A full-stack **Secure Note-Taking Application** built with **Node.js, Express, MongoDB (Mongoose), JWT (HTTP-only cookies), React, Tailwind CSS, and shadcn/ui**. It features role-based access control (User & Admin), paginated REST APIs, database indexing, and MongoDB Aggregation Pipelines (`$unwind`/`$group` and `$lookup`).

---

## Default Admin Credentials

- **Email**: `admin@example.com`
- **Password**: `admin123`

---

## Tech Stack

### Backend

- **Runtime & Framework**: Node.js, Express.js (ES Modules)
- **Database**: MongoDB with Mongoose
- **Authentication & Security**: JWT (`jsonwebtoken`), `bcrypt`, HTTP-only cookies, CORS
- **Optimization**: Server-side pagination, explicit `schema.index()` indexing

### Frontend

- **Framework**: React 19 + Vite + React Router
- **Styling & UI**: Tailwind CSS v4 + shadcn/ui (`@base-ui/react`, `lucide-react`)

---

## Features

- **Authentication**: User registration, login, logout, session restore (`/auth/me`) via HTTP-only cookies, and Admin seed script.
- **Role-Based Access Control (RBAC)**:
  - **User**: Create, view, update, and delete their own notes; publish public posts.
  - **Admin**: Inherits all User capabilities, plus full user management, view/edit/delete any user's notes, and view users grouped by interests.
- **Public Posts & `$lookup` Aggregation**: Anyone can view public posts and view all posts belonging to a specific user via a single `$lookup` aggregation pipeline.
- **Interests Analytics**: Admin-only view grouping users by their interests using a single `User.aggregate()` pipeline (`$unwind`, `$group`, `$sort`).
- **Pagination & Indexing**: All list endpoints support `page` and `limit` query parameters with consistent metadata (`totalItems`, `totalPages`, `currentPage`, `limit`, `data`), backed by minimal `schema.index()` definitions.

---

## API Endpoints (`/api/v1`)

### Health
| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/` | Public | Health check returning `success`, `message`, and `timestamp` |

### Authentication

| Method | Endpoint                | Access        | Description                          |
| ------ | ----------------------- | ------------- | ------------------------------------ |
| `POST` | `/api/v1/auth/register` | Public        | Register a new user account          |
| `POST` | `/api/v1/auth/login`    | Public        | Login and set HTTP-only JWT cookie   |
| `POST` | `/api/v1/auth/logout`   | Authenticated | Clear the authentication cookie      |
| `GET`  | `/api/v1/auth/me`       | Authenticated | Get currently logged-in user profile |

### Notes (User)

| Method   | Endpoint                        | Access        | Description                                         |
| -------- | ------------------------------- | ------------- | --------------------------------------------------- |
| `POST`   | `/api/v1/notes`                 | Authenticated | Create a new note for the logged-in user            |
| `GET`    | `/api/v1/notes?page=1&limit=10` | Authenticated | Get paginated notes belonging to the logged-in user |
| `GET`    | `/api/v1/notes/:id`             | Owner / Admin | Get a single note by ID                             |
| `PATCH`  | `/api/v1/notes/:id`             | Owner / Admin | Update note title and/or content                    |
| `DELETE` | `/api/v1/notes/:id`             | Owner / Admin | Delete a note by ID                                 |

### Admin Management & Analytics

| Method   | Endpoint                              | Access | Description                                          |
| -------- | ------------------------------------- | ------ | ---------------------------------------------------- |
| `POST`   | `/api/v1/users`                       | Admin  | Create a new user                                    |
| `GET`    | `/api/v1/users?page=1&limit=10`       | Admin  | Get paginated list of all users                      |
| `GET`    | `/api/v1/users/:id`                   | Admin  | Get a single user by ID                              |
| `PATCH`  | `/api/v1/users/:id`                   | Admin  | Update user `name`, `email`, and `interests`         |
| `DELETE` | `/api/v1/users/:id`                   | Admin  | Delete a user by ID                                  |
| `GET`    | `/api/v1/admin/notes?page=1&limit=10` | Admin  | Get paginated list of all users' notes               |
| `GET`    | `/api/v1/admin/notes/:id`             | Admin  | Get any note by ID                                   |
| `PATCH`  | `/api/v1/admin/notes/:id`             | Admin  | Update any user's note                               |
| `DELETE` | `/api/v1/admin/notes/:id`             | Admin  | Delete any user's note                               |
| `GET`    | `/api/v1/admin/users/interests`       | Admin  | Group users by interests (single `User.aggregate()`) |

### Posts

| Method | Endpoint                                  | Access        | Description                                    |
| ------ | ----------------------------------------- | ------------- | ---------------------------------------------- |
| `POST` | `/api/v1/posts`                           | Authenticated | Create a new public post                       |
| `GET`  | `/api/v1/posts?page=1&limit=10`           | Public        | Get paginated list of all public posts         |
| `GET`  | `/api/v1/users/:id/posts?page=1&limit=10` | Public        | Get a user's profile and posts using `$lookup` |

---

## How to Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/rohanul-haque/note-app.git
cd note-app
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
NODE_ENV=development
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

Seed the initial Admin user (optional):

```bash
npm run seed:admin
```

Start the backend server:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:8080/api/v1
```

Start the frontend development server:

```bash
npm run dev
```

---

## 👤 Author

- **MD Rohanul Haque Rohan**
- Portfolio: [rohanul-haque.me](https://rohanul-haque.me)
- GitHub: [@rohanul-haque](https://github.com/rohanul-haque)
- LinkedIn: [MD Rohanul Haque Rohan](https://www.linkedin.com/in/md-rohanul-haque/)
