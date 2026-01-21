package repository

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
)

// Repository holds all database repositories
type Repository struct {
	db *pgxpool.Pool
	// Add generated sqlc queries here
	// Queries *db.Queries
}

// New creates a new Repository instance
func New(db *pgxpool.Pool) *Repository {
	return &Repository{
		db: db,
		// Queries: db.New(db),
	}
}

// Ping checks if the database connection is alive
func (r *Repository) Ping(ctx context.Context) error {
	return r.db.Ping(ctx)
}

// Close closes the database connection pool
func (r *Repository) Close() {
	if r.db != nil {
		r.db.Close()
	}
}

// GetDB returns the database pool (for transactions, etc.)
func (r *Repository) GetDB() *pgxpool.Pool {
	return r.db
}
