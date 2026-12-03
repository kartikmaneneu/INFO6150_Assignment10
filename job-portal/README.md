# JobHub – Admin and Employee Portal (frontend)

Assignment 10 frontend: React + Vite, Redux Toolkit, React Router and Material UI.

## Setup

```bash
npm install
cp .env.example .env   # VITE_API_URL points to the backend (default http://localhost:5000)
npm run dev
```

Start the backend in `../backend` first (see the root README).

## Redux store (`src/store`)

| Slice | State |
|---|---|
| `authSlice` | Signed-in user (persisted to localStorage), login loading/error |
| `adminSlice` | Users list for the Employees page, add-job loading/success/error |
| `jobsSlice` | Jobs from `GET /jobs`, loading/error, current pagination page |
| `companiesSlice` | Uploaded images from `GET /user/images` for the Company Showcase |
| `uiSlice` | Contact form "sent" flag, logout success message |

## Routes

All routes require login. Opening a page for the other role redirects to your own home page.

| Route | Role | Page |
|---|---|---|
| `/login` | Everyone | Login |
| `/employees` | Admin | All users (name, email, type) |
| `/add-job` | Admin | Add Job form → `POST /create/job` |
| `/` | Employee | Home |
| `/about` | Employee | About |
| `/job-listings` | Employee | Assignment 9 Job Listings from `src/data/jobPosts.js` (title, required skills, salary) |
| `/jobs` | Employee | Posted Jobs from `GET /jobs` (cards + pagination) |
| `/contact` | Employee | Contact |
| `/companies` | Employee | Company Showcase |

## Folder structure

```text
src/
  api/          Axios instance
  components/   Layout (role-aware navbar), ProtectedRoute, Footer
  data/         jobPosts.js (static Assignment 9 job listings)
  pages/        One folder per page (Admin/, JobListings/, Jobs/, Home/, ...)
  store/        Redux store and slices
```
