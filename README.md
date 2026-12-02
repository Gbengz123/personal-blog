# Personal Blog

A full-stack personal blog platform built with **React** and **Express**. The project is organized as a monorepo containing three applications: a REST API backend, a public-facing blog for readers, and an admin dashboard for managing content.

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [1. Backend (BLOG_API)](#1-backend-blog_api)
  - [2. Admin Frontend](#2-admin-frontend)
  - [3. User Frontend](#3-user-frontend)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Database Schema](#database-schema)
- [Available Scripts](#available-scripts)
- [Deployment](#deployment)
- [License](#license)

## Overview

This project is a complete blogging platform with two distinct frontends sharing a single backend:

- **Users Frontend** — the public blog where visitors can read posts, browse by category, and leave comments (as a registered user or a guest).
- **Admin Frontend** — a protected dashboard where the blog owner can write and manage posts, moderate comments, and view site statistics.

The backend exposes a versioned REST API with JWT-based authentication, request validation, and email notifications for new comments.

## Architecture

```
personal-blog/
├── BLOG_API/          # Express + Prisma REST API (backend)
├── AdminFrontend/     # React admin dashboard (protected)
└── UsersFrontend/     # React public blog (readers)
```

The two frontends are independent single-page applications that both consume the same `BLOG_API` backend. The API is split into two route groups:

- `/api/*` — public endpoints consumed by the **Users Frontend**.
- `/api/admin/*` — protected endpoints (JWT required) consumed by the **Admin Frontend**.

## Tech Stack

### Backend (`BLOG_API`)
- **Express 5** — HTTP server and routing
- **TypeScript** — type safety
- **Prisma** — ORM and database migrations
- **PostgreSQL** — relational database
- **Zod** — request validation schemas
- **JWT (jsonwebtoken) + Passport** — authentication
- **bcrypt** — password hashing
- **Resend** — transactional email (new comment notifications)
- **tsx** — TypeScript execution for development

### Admin Frontend (`AdminFrontend`)
- **React 19** + **Vite**
- **TypeScript**
- **Tailwind CSS 4**
- **TanStack Query** — server state management
- **React Router 7** — routing
- **Tiptap** — rich text post editor
- **Zod** — form validation
- **Sonner** — toast notifications
- **Lucide React** — icons

### Users Frontend (`UsersFrontend`)
- **React 19** + **Vite**
- **TypeScript**
- **Tailwind CSS 4**
- **TanStack Query** — server state management
- **React Router 7** — routing
- **Tiptap HTML** — rendering rich post content
- **DOMPurify** — sanitizing rendered HTML
- **Zod** — form validation
- **Sonner** — toast notifications

## Features

### Public Blog (Users Frontend)
- Browse a paginated list of published posts
- Featured post and category browsing on the home page
- Read full posts with rich text content
- Search and filter posts by category
- View post comments with pagination
- Comment as a registered user or as a guest
- User registration, login, and password reset flow
- Responsive, themeable UI

### Admin Dashboard (Admin Frontend)
- Secure JWT-protected login
- Dashboard with site statistics:
  - Total, published, and draft posts
  - Total and pending-review comments
  - Posts created this month
  - Recent posts overview
- Create, edit, and delete posts
- Rich text editor (Tiptap) with formatting toolbar
- Publish/draft toggle, featured flag, categories, and tags
- Comment moderation (approve / reject / delete)
- Comment filtering by status and author type

### Backend (BLOG_API)
- RESTful API with Zod-validated requests
- JWT authentication with role-based access (`admin` vs `user`)
- Password hashing with bcrypt
- Post view tracking (deduplicated by IP)
- Comment moderation workflow (`PENDING` / `APPROVED`)
- Email notifications on new comments via Resend
- Centralized error handling and async request wrapper
- CORS configuration for multiple client origins

## Getting Started

### Prerequisites

- **Node.js** (v20+ recommended)
- **npm** (or pnpm/yarn)
- **PostgreSQL** database (local or hosted)
- A **Resend** API key (for email notifications)

### 1. Backend (BLOG_API)

```bash
cd BLOG_API
npm install
```

Create a `.env` file in `BLOG_API/` (see [Environment Variables](#environment-variables)), then run the database migrations:

```bash
npx prisma migrate dev
npx prisma generate
```

Start the development server:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

### 2. Admin Frontend

```bash
cd AdminFrontend
npm install
npm run dev
```

The admin dashboard will be available at `http://localhost:5173` (or the next available port).

### 3. User Frontend

```bash
cd UsersFrontend
npm install
npm run dev
```

The public blog will be available at `http://localhost:5174` (or the next available port).

> **Note:** Both frontends read the API base URL from environment variables. Make sure the backend's `CLIENT_URLS` includes the origins of both frontends for CORS to work.

## Environment Variables

### Backend (`BLOG_API/.env`)

| Variable | Description | Example |
| --- | --- | --- |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql://user:pass@localhost:5432/personal_blog` |
| `JWT_SECRET` | Secret used to sign JWT tokens | `your-long-random-secret` |
| `RESEND_API_KEY` | API key for Resend email service | `re_xxxxxxxxxxxx` |
| `USER_FRONTEND_URL` | Public URL of the users frontend | `https://your-blog.vercel.app` |
| `PORT` | Port the API listens on | `3000` |
| `CLIENT_URLS` | Comma-separated list of allowed CORS origins | `http://localhost:5173,http://localhost:5174` |

### Admin Frontend (`AdminFrontend/.env.production`)

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the backend API | `https://your-blog-api.onrender.com` |

### Users Frontend (`UsersFrontend/.env.production`)

| Variable | Description | Example |
| --- | --- | --- |
| `API_URL` | Base URL of the backend API | `https://your-blog-api.onrender.com` |

## API Reference

Base URL: `/api`

### Public Endpoints (Users Frontend)

#### Auth
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/auth/register` | Register a new user |
| `POST` | `/auth/login` | Log in and receive a JWT |

#### Posts
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/posts` | List posts (supports pagination, search, sort, category filter) |
| `GET` | `/posts/:id` | Get a single post (increments view count) |
| `GET` | `/posts/:id/comments` | Get comments for a post (paginated) |

#### Categories
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/categories` | List all categories |

#### Comments
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/comments` | Create a comment (guest or authenticated) |
| `PATCH` | `/comments/:id` | Update a comment |
| `DELETE` | `/comments/:id` | Delete a comment |

#### Home
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/home` | Get featured post and categories for the home page |

### Admin Endpoints (Admin Frontend)

All admin endpoints require a valid JWT (`Authorization: Bearer <token>`).

#### Auth
| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/admin/auth/login` | Admin login |

#### Posts
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/admin/posts` | List all posts (including drafts) |
| `POST` | `/admin/posts/create` | Create a new post |
| `GET` | `/admin/posts/edit-post/:id` | Get post data for editing |
| `PATCH` | `/admin/posts/edit-post/:id` | Update a post |
| `DELETE` | `/admin/posts/:id` | Delete a post |
| `GET` | `/admin/posts/categories` | List categories |

#### Comments
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/admin/comments` | List comments (filter by status/author) |
| `GET` | `/admin/comments/stats` | Get comment statistics |
| `PATCH` | `/admin/comments/:id/approve` | Approve or reject a comment |
| `DELETE` | `/admin/comments/:id` | Delete a comment |

#### Dashboard
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/admin/dashboard` | Get dashboard statistics and recent posts |

## Database Schema

The Prisma schema (`BLOG_API/prisma/schema.prisma`) defines the following models:

- **User** — registered readers who can comment (`username`, `email`, `password`).
- **Admin** — blog authors who manage content (`first_name`, `last_name`, `email`, `password`).
- **Post** — blog posts with rich `content` (JSON), `contentText` (plain text for search), `published`, `featured`, `views`, `tags`, and relations to `Category` and `Admin` (author).
- **Category** — post categories with a unique `name` and `slug`.
- **PostView** — tracks individual post views by IP for deduplication.
- **Comments** — comments on posts, supporting both registered users and guests (`guest_name`), with a moderation `status` (`PENDING` / `APPROVED`).

## Available Scripts

### Backend (`BLOG_API`)
| Script | Description |
| --- | --- |
| `npm run dev` | Start the API in watch mode with `tsx` |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled server |

### Frontends (`AdminFrontend` / `UsersFrontend`)
| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Deployment

The applications are designed to be deployed independently:

- **Backend** — deploy `BLOG_API` to a Node host (e.g. Render, Railway, Fly.io). Set all environment variables and run `npx prisma migrate deploy` on release.
- **Frontends** — deploy `AdminFrontend` and `UsersFrontend` to a static host (e.g. Vercel, Netlify). Set the API URL environment variable to point at the deployed backend, and add both frontend origins to the backend's `CLIENT_URLS`.

## License

This project is licensed under the ISC License.