# Task/Project Manager — Backend

Production-quality REST API for a Task/Project Manager application, built with Spring Boot 3.
It exposes CRUD and filtering endpoints for **Projects** and **Tasks** and is consumed by a
separate React (Vite) frontend.

## Tech Stack

- **Java 21**, **Spring Boot 3.4.x**, **Maven** (with wrapper)
- Spring Web (REST), Spring Data JPA, Bean Validation
- **PostgreSQL** (runtime / prod-like default), **H2** (tests only)
- **Flyway** for database migrations
- **springdoc-openapi** (Swagger UI)
- Spring Boot Actuator
- JUnit 5, Spring Boot Test, Mockito

## Architecture

Layered design under `com.example.taskmanager`:

```
entity      JPA entities (Project, Task) + enums
repository  Spring Data JPA repositories + JPA Specifications
dto         request/response records
mapper      manual entity <-> DTO mappers
service     business logic + transaction boundaries
web         REST controllers
exception   global @RestControllerAdvice + error model
config      CORS, JPA auditing, OpenAPI
```

DTOs (Java records) are always used at the API boundary — entities are never exposed directly.

## Domain

- **Project**: `id`, `name` (required, unique), `description`, `status` {ACTIVE, ARCHIVED}
  (default ACTIVE), `createdAt`, `updatedAt`. One project has many tasks.
- **Task**: `id`, `title` (required), `description`, `status` {TODO, IN_PROGRESS, DONE}
  (default TODO), `priority` {LOW, MEDIUM, HIGH} (default MEDIUM), `dueDate` (nullable),
  `project` (required), `createdAt`, `updatedAt`.

Timestamps are maintained automatically via JPA auditing (`@CreatedDate` / `@LastModifiedDate`).

## API

Base path: `/api` — all JSON.

### Projects

| Method | Path                        | Description                                    | Success |
|--------|-----------------------------|------------------------------------------------|---------|
| GET    | `/api/projects`             | Paged list; filters: `status`, `page`, `size`, `sort` | 200 (Page<ProjectDto>) |
| GET    | `/api/projects/{id}`        | Single project                                 | 200 / 404 |
| POST   | `/api/projects`             | Create `{name, description, status?}`          | 201 (ProjectDto) |
| PUT    | `/api/projects/{id}`        | Update `{name, description, status}`           | 200 |
| DELETE | `/api/projects/{id}`        | Delete                                         | 204 |
| GET    | `/api/projects/{id}/tasks`  | Tasks for a project                            | 200 (List<TaskDto>) |

### Tasks

| Method | Path                       | Description                                                          | Success |
|--------|----------------------------|----------------------------------------------------------------------|---------|
| GET    | `/api/tasks`               | Paged list; filters: `projectId`, `status`, `priority`, `q`, paging | 200 (Page<TaskDto>) |
| GET    | `/api/tasks/{id}`          | Single task                                                          | 200 / 404 |
| POST   | `/api/tasks`               | Create `{title, description?, status?, priority?, dueDate?, projectId}` | 201 (400 if projectId invalid) |
| PUT    | `/api/tasks/{id}`          | Update full task (incl. `projectId`)                                | 200 |
| PATCH  | `/api/tasks/{id}/status`   | Update `{status}` only                                              | 200 |
| DELETE | `/api/tasks/{id}`          | Delete                                                              | 204 |

**ProjectDto**: `id, name, description, status, taskCount, createdAt, updatedAt`

**TaskDto**: `id, title, description, status, priority, dueDate, projectId, projectName, createdAt, updatedAt`

**Page** JSON: `content[], totalElements, totalPages, number, size, first, last`

### Error shape

```json
{
  "timestamp": "2026-01-01T00:00:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "path": "/api/tasks",
  "fieldErrors": [{ "field": "title", "message": "title is required" }]
}
```

`fieldErrors` is present only for validation failures.

## CORS

The React dev server at `http://localhost:5173` is allowed globally for `/api/**`.
Override via `app.cors.allowed-origins` (comma-separated).

## Configuration & Environment Variables

Default profile targets a prod-like **PostgreSQL** with localhost defaults:

| Variable      | Default                                       |
|---------------|-----------------------------------------------|
| `DB_URL`      | `jdbc:postgresql://localhost:5432/taskmanager`|
| `DB_USER`     | `taskmanager`                                 |
| `DB_PASSWORD` | `taskmanager`                                 |

`server.port=8080`, `spring.jpa.open-in-view=false`, Flyway enabled (migrations in
`src/main/resources/db/migration`).

A `dev` profile (`-Dspring-boot.run.profiles=dev`) enables SQL logging.

### Running PostgreSQL

The root `docker-compose.yml` (in the repository root) provides a PostgreSQL instance
matching the defaults above. Start it with:

```bash
docker compose up -d
```

## Run

```bash
# Windows PowerShell
.\mvnw.cmd spring-boot:run

# macOS/Linux
./mvnw spring-boot:run
```

- API: `http://localhost:8080/api`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- Health: `http://localhost:8080/actuator/health`

## Tests

Tests run **fully offline** using an in-memory **H2** database in PostgreSQL-compatibility
mode (`MODE=PostgreSQL`). The `test` profile disables Flyway and uses Hibernate
`ddl-auto=create-drop`, so no real PostgreSQL or network access is required.

```bash
.\mvnw.cmd test        # Windows
./mvnw test            # macOS/Linux
```

Test coverage:

- `@DataJpaTest` repository/specification tests (filter by status/priority/projectId, title search)
- `@WebMvcTest` controller tests for `TaskController` and `ProjectController` (status codes,
  validation 400s, 404s, JSON structure) with mocked services
- `@SpringBootTest` end-to-end integration test (create → get → list → update → patch → delete)

## Docker

A multi-stage `Dockerfile` builds with Maven and runs on `eclipse-temurin:21-jre`:

```bash
docker build -t task-manager-backend .
docker run -p 8080:8080 task-manager-backend
```

## License

MIT © 2026 Nachimuthu Easwaramoorthy
