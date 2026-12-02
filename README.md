# BookSphere: Library Management System (frontend)

A full-stack library app: readers browse the catalogue and borrow and return books, and admins manage books, authors, categories and users. This repo is the React frontend. The REST API is in [Library-Management-System-Backend](https://github.com/anupa87/Library-Management-System-Backend).

![Home page with featured books](docs/screenshots/home.jpg)

## Features

**Readers** can
- browse featured books without signing in, then sign up or log in
- search the catalogue by title and filter by category
- borrow an available book and return it from the book page or *My Account*
- see their open loans with due dates, and edit their name

**Admins** can
- add, edit and delete books, authors and categories
- add users (including other admins) and manage existing ones

| Library | Book page |
| --- | --- |
| ![Library](docs/screenshots/library.png) | ![Book page](docs/screenshots/book.png) |

| My loans | Admin dashboard |
| --- | --- |
| ![My loans](docs/screenshots/my-loans.png) | ![Admin dashboard](docs/screenshots/admin-dashboard.png) |

## Tech stack

React 18, Redux Toolkit (with redux-persist for the session), React Router, Material UI, Axios and Vite. Authentication uses a JWT from the backend, sent as a bearer token on each request.

```
React + Redux  ──HTTP/JSON + JWT──►  Spring Boot API  ──JPA──►  PostgreSQL
 (this repo)                        (backend repo)
```

## Run it locally

1. Start the backend and database. In the backend repo: `cp .env.example .env`, then `docker compose up`. Optionally run `./scripts/seed-demo-data.sh` there for sample books.
2. Start this app:

   ```bash
   npm ci
   npm run dev
   ```

3. Open http://localhost:5173. Log in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from the backend's `.env`, or register as a reader.

The app calls `http://localhost:8080/api/v1` by default. To use another backend, copy `.env.example` to `.env.local` and set `VITE_API_URL`.

## Project structure

```
src/
  api/          Axios instance that adds the JWT to requests
  features/     one folder per domain (auth, book, author, category, user, transaction)
                with components, an API service and a Redux slice
  pages/        routed pages (Library, Book, Dashboard, My Account)
  routes/       guards for signed-in users and admins
public/covers/  cover images for the demo books
```

## Background

I built this during a full-stack bootcamp in 2023 and updated it in 2026. Update includes: fixed sign-up so it signs you in properly, made borrowing and returning work end to end, fixed the layout and the profile page, moved the API URL to configuration, and added CI.
