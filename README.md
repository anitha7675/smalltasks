# Task Manager — Full-Stack (Spring Boot + React)

A full-stack **Task / Project Manager** built with a Spring Boot 3 + Spring Data JPA +
PostgreSQL backend and a React + TypeScript + Vite + Tailwind CSS frontend.

Manage projects and their tasks: create/edit/delete projects, organise tasks on a
status board (To Do / In Progress / Done), filter by status & priority, search, and
paginate — all backed by a clean REST API with OpenAPI/Swagger docs.

## Tech stack

| Layer | Technology |
|------|------------|
| Backend | Spring Boot 3, Spring Web, Spring Data JPA, Bean Validation, Flyway, springdoc-openapi |
| Database | PostgreSQL (H2 for tests) |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, axios, react-hook-form + zod |
| Tooling | Java 21, Maven, Node 24, Docker Compose |

## Architecture

```
┌──────────────────────────┐        REST/JSON (/api)        ┌───────────────────────────┐
│  React + Vite frontend    │  ───────────────────────────▶ │  Spring Boot backend       │
│  (Tailwind, React Query)  │  ◀───────────────────────────  │  Web → Service → JPA Repo  │
│  http://localhost:5173    │        CORS + dev proxy         │  http://localhost:8080     │
└──────────────────────────┘                                 └───────────┬───────────────┘
                                                                          │ JDBC
                                                                  ┌───────▼────────┐
                                                                  │  PostgreSQL 16  │
                                                                  └────────────────┘
```

## Repository layout

```
task-manager/
├── backend/            # Spring Boot REST API (see backend/README.md)
├── frontend/           # React + Vite SPA (see frontend/README.md)
├── docker-compose.yml  # Postgres + backend
└── README.md
```

## Quickstart

### 1. Start PostgreSQL (and optionally the backend) with Docker

```bash
docker compose up -d db          # just the database
# or
docker compose up --build        # database + backend
```

### 2. Run the backend (if not using Docker for it)

```bash
cd backend
./mvnw spring-boot:run
```

The API comes up at `http://localhost:8080`. Swagger UI: `http://localhost:8080/swagger-ui.html`.

### 3. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite dev server proxies `/api` to the backend on `:8080`.

## API overview

Base path `/api`. Full details in [`backend/README.md`](backend/README.md) and Swagger UI.

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/projects` | List projects (paginated, filter by `status`) |
| POST | `/api/projects` | Create a project |
| GET/PUT/DELETE | `/api/projects/{id}` | Get / update / delete a project |
| GET | `/api/projects/{id}/tasks` | Tasks for a project |
| GET | `/api/tasks` | List tasks (paginated; filter `projectId`, `status`, `priority`, `q`) |
| POST | `/api/tasks` | Create a task |
| GET/PUT/DELETE | `/api/tasks/{id}` | Get / update / delete a task |
| PATCH | `/api/tasks/{id}/status` | Update just a task's status |

## Testing

```bash
cd backend && ./mvnw test      # backend tests run on H2, no Postgres needed
cd frontend && npm run test    # frontend tests mock the API, no backend needed
```

## License

MIT © 2026 Nachimuthu Easwaramoorthy
