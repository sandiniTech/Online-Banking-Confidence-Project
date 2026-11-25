
-- =========================================================
-- Online Banking Confidence Project
-- Initial Database Setup
-- =========================================================

USE online_banking_confidence;

-- =========================================================
-- 1. Participants Table
-- =========================================================

CREATE TABLE IF NOT EXISTS participants (
    id CHAR(36) NOT NULL,
    participant_code VARCHAR(20) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_participants_participant_code (participant_code)
);

-- =========================================================
-- 2. Researchers Table
-- =========================================================

CREATE TABLE IF NOT EXISTS researchers (
    id CHAR(36) NOT NULL,
    username VARCHAR(50) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    PRIMARY KEY (id),
    UNIQUE KEY uq_researchers_username (username)
);

-- =========================================================
-- 3. Sessions Table
-- =========================================================

CREATE TABLE IF NOT EXISTS sessions (
    id CHAR(36) NOT NULL,
    participant_id CHAR(36) NOT NULL,
    mode ENUM('training', 'prediction') NOT NULL,
    started_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME NULL,

    PRIMARY KEY (id),

    CONSTRAINT fk_sessions_participant
        FOREIGN KEY (participant_id)
        REFERENCES participants(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- =========================================================
-- 4. Application Database User
-- =========================================================
-- Create this user manually if it does not already exist.
-- Replace the placeholder password with a secure password.
-- Do not use your MySQL root account in the application.

CREATE USER IF NOT EXISTS 'banking_app'@'localhost'
IDENTIFIED BY 'REPLACE_WITH_SECURE_PASSWORD';

-- =========================================================
-- 5. Application Database Permissions
-- =========================================================
-- Grant only the permissions required by the application.

GRANT SELECT, INSERT, UPDATE, DELETE
ON online_banking_confidence.*
TO 'banking_app'@'localhost';

-- =========================================================
-- End of Initial Database Setup
-- =========================================================
