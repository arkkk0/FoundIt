# FoundIt

**FoundIt** is a campus lost-and-found web application that helps students, faculty, and staff quickly report, find, and recover missing items around campus.

Built by team **#Mappers** for ITSC 3155 (Software Engineering).

**Live app:** https://foundit-web-l0bk.onrender.com

---

## Features

- **Accounts:** sign up, log in, log out, and manage your account (edit your name, email, or password, or delete your account)
- **Lost & found posts:** create, view, edit, and delete posts with a category, location, and date. Only the owner can edit or delete a post.
- **Photos:** found items need a photo, stored privately in Amazon S3
- **Comments:** comment on any post, and edit or delete your own comments
- **Tests on every pull request:** GitHub Actions runs the backend test suite automatically

## Tech stack

| Part | Tools |
|---|---|
| Frontend | React, TypeScript, Vite, React Router |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL with Kysely (queries and migrations) |
| Photo storage | Amazon S3 |
| Tests | Vitest and Supertest, run by GitHub Actions |
| Hosting | Render (web service, static site, and Postgres) |

The database design is in [`docs/ERD.md`](docs/ERD.md).

## Run it locally

You need **Node.js 20.6 or newer** and **PostgreSQL** running on your computer.

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env    # then fill in your own values
npm run migrate         # creates the tables and starter data
npm run dev             # starts the API on http://localhost:3000
```

Settings in `backend/.env`:

| Setting | What it is |
|---|---|
| `DATABASE_URL` | Your local Postgres connection, e.g. `postgres://postgres:postgres@localhost:5432/foundit` |
| `AWS_REGION`, `AWS_S3_BUCKET` | The S3 bucket for photos |
| `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` | Keys for an AWS user that can upload to that bucket |

Never commit `.env`. Only `.env.example` (setting names, no real values) belongs in the repo.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev             # opens on http://localhost:5173
```

The frontend sends every `/api` request to the backend on port 3000.

## Run the tests

From the `backend` folder, with Postgres running and migrations applied:

```bash
npm test
```

## Team

| Member | Main contributions |
|---|---|
| Raey Assefa | Database connection and migrate script, app layout and styles, UI mockup, posts and comments tests, S3 photo uploads, account page |
| Abhinav | Repo setup, navbar, React Router and pages, posts API, frontend connected to the API, login and sign up, post ownership |
| Yousaf Nasir | ERD and initial migration, Express server, comments API, password auth, sessions and account routes, GitHub Actions, Render deployment |
| Martin (left the course in Sprint 2) | Seed data for categories and drop-off points |
