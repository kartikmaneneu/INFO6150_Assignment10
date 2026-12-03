# INFO6150 Assignment 10 – Admin & Employee Portal with Redux

JobHub is a job portal with two role-based portals. State is managed with **Redux Toolkit**, the UI uses **Material UI**, and routes are protected by login and user type.

| Folder | What it is |
|---|---|
| [`backend/`](backend) | Backend: Node.js, Express, MongoDB (Mongoose), Swagger |
| [`job-portal/`](job-portal) | Frontend: React (Vite), Redux Toolkit, React Router, Material UI |

## What's new in Assignment 10

**Backend**
- `POST /user/create` requires `type`, which must be `"admin"` or `"employee"`; anything else returns `400`.
- `GET /users` returns every user field except the password.
- `POST /create/job` creates a job (`companyName`, `jobTitle`, `description`, `salary`).
- `GET /jobs` lists jobs, newest first.
- `POST /user/login` returns the user's `type`, which the frontend uses for routing.

**Frontend**
- All state (auth, users, jobs, company images, UI flags) lives in the Redux store (`job-portal/src/store`).
- Every route requires login. Unknown routes go to the user's home page.
- **Admin** can only open `/employees` (table of name, email, type) and `/add-job` (job form → `POST /create/job`).
- **Employee** can only open the Assignment 9 pages (`/`, `/about`, `/job-listings`, `/contact`, `/companies`) and `/jobs` (Posted Jobs), which loads jobs from `GET /jobs` and shows them as cards. `/job-listings` is the Assignment 9 page rendered with `map()` from the frontend `jobPosts` object (title, required skills, salary).
- Loading spinners during API calls, and pagination on the jobs page (4 per page).

## Running it

1. Backend:
   ```bash
   cd backend
   npm install
   cp .env.example .env    # set MONGO_URI (local MongoDB or Atlas)
   npm run seed            # optional: demo admin, employee and jobs
   npm start               # http://localhost:5000, docs at /api-docs
   ```
2. Frontend, in a second terminal:
   ```bash
   cd job-portal
   npm install
   cp .env.example .env    # VITE_API_URL=http://localhost:5000
   npm run dev             # http://localhost:5173
   ```

`npm run seed` creates these demo accounts (defined in `backend/scripts/seed.js`):

| Role | Email | Password |
|---|---|---|
| Admin | admin@jobhub.test | Admin@123 |
| Employee | employee@jobhub.test | Employee@123 |

You can also create users with `POST /user/create` (Swagger or `postman_collection.json`), for example:

```json
{ "fullName": "Jane Doe", "email": "jane@example.com", "password": "Password1!", "type": "admin" }
```
