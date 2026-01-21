.PHONY: all build run dev test clean migrate-up migrate-down migrate-create sqlc lint

# Variables
APP_NAME=inventory-server
BUILD_DIR=bin
MAIN_PATH=./cmd/api
DATABASE_URL?=postgres://postgres:postgres@localhost:5432/inventory?sslmode=disable

# Build
all: build

build:
	@echo "Building $(APP_NAME)..."
	@go build -o $(BUILD_DIR)/$(APP_NAME) $(MAIN_PATH)

run: build
	@echo "Running $(APP_NAME)..."
	@./$(BUILD_DIR)/$(APP_NAME)

dev:
	@echo "Running in development mode..."
	@go run $(MAIN_PATH)/main.go

# Testing
test:
	@echo "Running tests..."
	@go test -v -race -cover ./...

test-coverage:
	@echo "Running tests with coverage..."
	@go test -v -race -coverprofile=coverage.out ./...
	@go tool cover -html=coverage.out -o coverage.html

# Database migrations
migrate-up:
	@echo "Running migrations up..."
	@migrate -path db/migrations -database "$(DATABASE_URL)" up

migrate-down:
	@echo "Running migrations down..."
	@migrate -path db/migrations -database "$(DATABASE_URL)" down 1

migrate-drop:
	@echo "Dropping all migrations..."
	@migrate -path db/migrations -database "$(DATABASE_URL)" drop -f

migrate-create:
	@read -p "Enter migration name: " name; \
	migrate create -ext sql -dir db/migrations -seq $$name

migrate-force:
	@read -p "Enter version: " version; \
	migrate -path db/migrations -database "$(DATABASE_URL)" force $$version

# SQLC
sqlc:
	@echo "Generating sqlc..."
	@sqlc generate

sqlc-verify:
	@echo "Verifying sqlc..."
	@sqlc compile

# Linting
lint:
	@echo "Running linter..."
	@golangci-lint run ./...

# Dependencies
deps:
	@echo "Downloading dependencies..."
	@go mod download
	@go mod tidy

# Clean
clean:
	@echo "Cleaning..."
	@rm -rf $(BUILD_DIR)
	@rm -f coverage.out coverage.html

# Docker
docker-build:
	@echo "Building Docker image..."
	@docker build -t $(APP_NAME):latest .

docker-run:
	@echo "Running Docker container..."
	@docker run -p 8080:8080 --env-file .env $(APP_NAME):latest

# Help
help:
	@echo "Available commands:"
	@echo "  make build         - Build the application"
	@echo "  make run           - Build and run the application"
	@echo "  make dev           - Run in development mode"
	@echo "  make test          - Run tests"
	@echo "  make migrate-up    - Run database migrations"
	@echo "  make migrate-down  - Rollback last migration"
	@echo "  make migrate-create - Create new migration"
	@echo "  make sqlc          - Generate sqlc code"
	@echo "  make lint          - Run linter"
	@echo "  make deps          - Download dependencies"
	@echo "  make clean         - Clean build artifacts"
