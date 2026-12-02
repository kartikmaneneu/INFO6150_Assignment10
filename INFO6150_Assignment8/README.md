# INFO6150 Assignment 10 – Backend

This project implements a secure REST API for user management and image uploads using Node.js, Express, MongoDB, bcrypt, Swagger, and Multer.

## Features

- Create user with validation and a required `type` (`admin` or `employee`)
- Create and list job postings
- List all user details without passwords (`GET /users`)
- Authenticate users using email and password
- List uploaded user images without exposing account credentials
- Update user details while preventing email changes
- Delete user by email
- Fetch all users
- Upload one image per user
- Validate allowed image types: JPEG, PNG, and GIF
- Secure password hashing using bcrypt
- Swagger UI for API documentation

## Setup

1. Install dependencies:
   npm install
2. Copy `.env.example` or use the default `.env` file.
3. Set `MONGO_URI` in `.env` to your MongoDB connection string (local or Atlas). For Atlas, ensure your current IP is allowed in Network Access and the database user credentials are valid.
4. Set `FRONTEND_ORIGIN` to the frontend URL (default: `http://localhost:5173`) so the browser can access the API.
5. (Optional) Seed a demo admin, employee and jobs: `npm run seed`
6. Start the server:
   npm start
   The API starts only after MongoDB connects successfully.
7. Open Swagger docs at:
   http://localhost:5000/api-docs

## API Endpoints

- POST /user/create
- POST /user/login
- PUT /user/edit
- DELETE /user/delete
- GET /user/getAll
- GET /users (all user fields except password)
- POST /create/job
- GET /jobs
- GET /user/images
- POST /user/uploadImage

## Postman

A sample Postman collection is available in `postman_collection.json`.
