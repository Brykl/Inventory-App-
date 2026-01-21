#!/bin/bash
set -e

# Ensure password authentication is enabled for all connections
cat >> "$PGDATA/pg_hba.conf" << EOF
# Allow connections from any host with password
host all all 0.0.0.0/0 scram-sha-256
host all all ::/0 scram-sha-256
EOF

# Reload PostgreSQL configuration
pg_ctl reload -D "$PGDATA"
