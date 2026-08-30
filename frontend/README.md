# Task Manager Frontend

React + TypeScript + Vite + Tailwind CSS frontend for the Task Manager full-stack app.

## Tech stack

- React 18 + TypeScript
- Vite (port 5173)
- Tailwind CSS v3
- React Router v6
- TanStack Query v5
- axios
- react-hook-form + zod
- lucide-react (icons)
- vitest + React Testing Library (jsdom)

## Getting started

```bash
npm install
npm run dev
```

The Vite dev server proxies `/api` to `http://localhost:8080` (the Spring Boot backend).

Open `http://localhost:5173`.

## Build

```bash
npm run build
```

## Test

```bash
npm run test
```

Tests use mocked API calls, so no backend is required.

## Environment variables

- `VITE_API_BASE_URL` — defaults to `/api`
