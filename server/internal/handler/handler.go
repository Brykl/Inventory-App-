package handler

import (
	"github.com/gin-gonic/gin"

	"github.com/balcarpet/inventory-server/internal/service"
)

// Handler holds all HTTP handlers
type Handler struct {
	services *service.Services
}

// New creates a new Handler instance
func New(services *service.Services) *Handler {
	return &Handler{
		services: services,
	}
}

// RegisterRoutes registers all API routes
func (h *Handler) RegisterRoutes(r *gin.Engine) {
	// Health check (no prefix)
	r.GET("/healthz", h.HealthCheck)
	r.GET("/readyz", h.ReadinessCheck)

	// API v1 routes
	v1 := r.Group("/api/v1")
	{
		// Example routes - replace with your actual routes
		v1.GET("/ping", h.Ping)

		// Add more route groups here
		// products := v1.Group("/products")
		// {
		//     products.GET("", h.ListProducts)
		//     products.GET("/:id", h.GetProduct)
		//     products.POST("", h.CreateProduct)
		//     products.PUT("/:id", h.UpdateProduct)
		//     products.DELETE("/:id", h.DeleteProduct)
		// }
	}
}

// Ping is a simple ping handler
func (h *Handler) Ping(c *gin.Context) {
	c.JSON(200, gin.H{
		"message": "pong",
	})
}
