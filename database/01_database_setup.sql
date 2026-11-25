
-- =========================================================
-- Online Banking Confidence Project
-- Phase 4: Database Setup
-- =========================================================

-- 1. Create the project database
CREATE DATABASE IF NOT EXISTS online_banking_confidence;

USE online_banking_confidence;

-- 2. Database verification
SELECT DATABASE();

-- =========================================================
-- 3. Application database user
-- =========================================================

-- Create the application user if it does not already exist.
-- Set the password securely when configuring the environment.

CREATE USER IF NOT EXISTS 'banking_app'@'localhost'
IDENTIFIED BY 'REPLACE_WITH_SECURE_PASSWORD';

-- Grant the minimum required application privileges.
GRANT SELECT, INSERT, UPDATE, DELETE
ON online_banking_confidence.*
TO 'banking_app'@'localhost';

-- 4. Verify application user privileges
SHOW GRANTS FOR 'banking_app'@'localhost';

-- 5. Verify database tables

SHOW TABLES;
