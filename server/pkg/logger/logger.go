package logger

import (
	"os"
	"time"

	"github.com/rs/zerolog"
)

// Logger is the global logger instance
var Logger zerolog.Logger

// Init initializes the global logger with JSON output
func Init(level string, env string) {
	// Set time format
	zerolog.TimeFieldFormat = time.RFC3339

	// Parse log level
	logLevel, err := zerolog.ParseLevel(level)
	if err != nil {
		logLevel = zerolog.InfoLevel
	}

	// Create logger with JSON output
	Logger = zerolog.New(os.Stdout).
		Level(logLevel).
		With().
		Timestamp().
		Str("service", "inventory-api").
		Str("env", env).
		Logger()
}

// Info logs an info message
func Info() *zerolog.Event {
	return Logger.Info()
}

// Error logs an error message
func Error() *zerolog.Event {
	return Logger.Error()
}

// Debug logs a debug message
func Debug() *zerolog.Event {
	return Logger.Debug()
}

// Warn logs a warning message
func Warn() *zerolog.Event {
	return Logger.Warn()
}

// Fatal logs a fatal message and exits
func Fatal() *zerolog.Event {
	return Logger.Fatal()
}
