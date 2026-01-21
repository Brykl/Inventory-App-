-- Initial migration
-- Add your tables here

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Example table (replace with your actual schema)
-- CREATE TABLE products (
--     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
--     name VARCHAR(255) NOT NULL,
--     description TEXT,
--     price DECIMAL(10, 2) NOT NULL,
--     quantity INTEGER NOT NULL DEFAULT 0,
--     created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
--     updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
-- );

-- Example index
-- CREATE INDEX idx_products_name ON products(name);
