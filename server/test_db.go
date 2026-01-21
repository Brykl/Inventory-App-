package main

import (
	"context"
	"fmt"
	"time"

	"github.com/jackc/pgx/v5/pgxpool"
)

func main() {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()

	connStr := "postgres://postgres:postgres@127.0.0.1:5433/inventory?sslmode=disable"
	fmt.Println("Connecting to:", connStr)

	pool, err := pgxpool.New(ctx, connStr)
	if err != nil {
		fmt.Println("Failed to create pool:", err)
		return
	}
	defer pool.Close()

	if err := pool.Ping(ctx); err != nil {
		fmt.Println("Failed to ping:", err)
		return
	}

	fmt.Println("Successfully connected to database!")
}
