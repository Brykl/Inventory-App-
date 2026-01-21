package service

import (
	"context"

	"github.com/balcarpet/inventory-server/internal/repository"
)

// Services holds all application services
type Services struct {
	repo *repository.Repository
	// Add more services here
}

// New creates a new Services instance
func New(repo *repository.Repository) *Services {
	return &Services{
		repo: repo,
	}
}

// HealthCheck checks the health of all dependencies
func (s *Services) HealthCheck(ctx context.Context) error {
	return s.repo.Ping(ctx)
}
