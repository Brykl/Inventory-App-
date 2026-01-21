# PostgreSQL with proper authentication settings
FROM postgres:16-alpine

# Set default environment variables
ENV POSTGRES_USER=postgres
ENV POSTGRES_PASSWORD=postgres
ENV POSTGRES_DB=inventory

# Configure authentication - allow md5/scram for all
ENV POSTGRES_HOST_AUTH_METHOD=scram-sha-256
ENV POSTGRES_INITDB_ARGS="--auth-host=scram-sha-256 --auth-local=scram-sha-256"

# Expose PostgreSQL port
EXPOSE 5432
