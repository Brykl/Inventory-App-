# Inventory API Server

Go API server for the Inventory application built with Gin framework.

## Features

- **Gin** web framework
- **JSON logging** with zerolog
- **PostgreSQL** database with pgx driver
- **SQLC** for type-safe SQL queries
- **golang-migrate** for database migrations
- Graceful shutdown
- Health checks (liveness & readiness probes)
- Request ID tracking
- CORS middleware

## Project Structure

```
server/
├── cmd/
│   └── api/
│       └── main.go          # Application entry point
├── internal/
│   ├── config/              # Configuration management
│   ├── db/                  # Generated sqlc code (gitignored)
│   ├── handler/             # HTTP handlers
│   ├── middleware/          # Custom middleware
│   ├── repository/          # Database layer
│   └── service/             # Business logic layer
├── pkg/
│   └── logger/              # Logging package
├── db/
│   ├── migrations/          # SQL migration files
│   └── queries/             # SQL query files for sqlc
├── sqlc.yaml                # SQLC configuration
├── Makefile                 # Build and development commands
├── Dockerfile               # Docker build file
└── .env.example             # Example environment variables
```

## Prerequisites

- Go 1.22+
- PostgreSQL 15+
- [migrate](https://github.com/golang-migrate/migrate) CLI
- [sqlc](https://sqlc.dev/) CLI

## Quick Start

1. **Clone and setup environment:**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your database credentials
   ```

2. **Install dependencies:**
   ```bash
   go mod download
   go mod tidy
   ```

3. **Run database migrations:**
   ```bash
   make migrate-up
   ```

4. **Generate sqlc code:**
   ```bash
   make sqlc
   ```

5. **Run the server:**
   ```bash
   make dev
   ```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/healthz` | Liveness probe |
| GET | `/readyz` | Readiness probe |
| GET | `/api/v1/ping` | Simple ping endpoint |

## Development Commands

```bash
# Run in development mode
make dev

# Build binary
make build

# Run tests
make test

# Run linter
make lint

# Database migrations
make migrate-up       # Apply migrations
make migrate-down     # Rollback last migration
make migrate-create   # Create new migration

# Generate sqlc code
make sqlc
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `SERVER_HOST` | Server host | `0.0.0.0` |
| `SERVER_PORT` | Server port | `8080` |
| `ENV` | Environment (development/production) | `development` |
| `DATABASE_URL` | PostgreSQL connection string | - |
| `LOG_LEVEL` | Log level (debug/info/warn/error) | `info` |

## Docker

```bash
# Build image
make docker-build

# Run container
make docker-run
```

## License

MIT
