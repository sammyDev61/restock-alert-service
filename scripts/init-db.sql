-- Initialize database for Restock Alert Service
CREATE DATABASE IF NOT EXISTS restock_alert;

-- Create user if not exists
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'restock_user') THEN
        CREATE ROLE restock_user LOGIN PASSWORD 'restock_password';
    END IF;
END
$$;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE restock_alert TO restock_user;