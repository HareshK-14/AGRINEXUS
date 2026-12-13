-- =============================================================================
-- AgriNexus AI - Database and User Initialization Script
-- Run this as superuser 'postgres'
-- =============================================================================

-- 1. Create Role 'agrinexus' if not exists
DO $$
BEGIN
    IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'agrinexus') THEN
        CREATE ROLE agrinexus WITH LOGIN PASSWORD 'agrinexus123' CREATEDB;
    ELSE
        ALTER ROLE agrinexus WITH PASSWORD 'agrinexus123';
    END IF;
END
$$;

-- 2. Create Database 'agrinexus' if not exists
SELECT 'CREATE DATABASE agrinexus WITH OWNER = agrinexus ENCODING = ''UTF8'''
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'agrinexus')\gexec

-- 3. Grant Privileges
GRANT ALL PRIVILEGES ON DATABASE agrinexus TO agrinexus;
