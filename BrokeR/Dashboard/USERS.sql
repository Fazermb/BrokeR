CREATE TABLE users (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    
    -- Basic Identity
    full_name       VARCHAR(120) NOT NULL,
    email           VARCHAR(150) UNIQUE NOT NULL,
    phone           VARCHAR(30),
    prc_license     VARCHAR(50) UNIQUE,      -- PRC license number
    address         VARCHAR(255),            -- Home or office address

    -- Authentication
    password_hash   TEXT NOT NULL,           -- store hashed password (bcrypt, argon2, etc.)
    role            VARCHAR(20) NOT NULL DEFAULT 'client', 
    -- values: 'client', 'broker', 'admin'

    -- Profile
    profile_photo   TEXT,                    -- store URL
    gender          VARCHAR(20),
    tagline         VARCHAR(160),
    
    -- Status & Verification
    is_active       TINYINT(1) NOT NULL DEFAULT 1,
    is_verified     TINYINT(1) NOT NULL DEFAULT 0, -- email verification OR KYC
    last_login      TIMESTAMP NULL DEFAULT NULL,

    -- System timestamps
    created_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);