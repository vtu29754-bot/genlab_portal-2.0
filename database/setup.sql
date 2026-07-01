-- ============================================================
-- FILE: database/setup.sql
-- PURPOSE: Create or migrate the donations table for CCAvenue
--
-- HOW TO RUN (fresh install):
--   Open phpMyAdmin → SQL tab → paste everything below → Go
--
-- HOW TO RUN (existing table migration):
--   Run the ALTER TABLE block at the bottom only
-- ============================================================

CREATE DATABASE IF NOT EXISTS donation_db;
USE donation_db;

-- ============================================================
-- OPTION A: Fresh install
-- ============================================================
CREATE TABLE IF NOT EXISTS donations (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    donor_name       VARCHAR(100)  NOT NULL,
    donor_email      VARCHAR(150)  NOT NULL,
    donor_phone      VARCHAR(20)   DEFAULT NULL,
    amount           DECIMAL(10,2) NOT NULL,
    currency         VARCHAR(10)   DEFAULT 'INR',
    transaction_id   VARCHAR(100)  DEFAULT NULL,   -- CCAvenue tracking_id
    order_id         VARCHAR(100)  DEFAULT NULL,   -- Our unique order ID
    payment_status   ENUM('pending','success','failed') DEFAULT 'pending',
    payment_gateway  VARCHAR(50)   DEFAULT 'CCAvenue',
    transaction_date DATE          DEFAULT NULL,
    transaction_time TIME          DEFAULT NULL,
    message          TEXT          DEFAULT NULL,
    created_at       TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);

SELECT '✅ donations table ready!' AS Status;

-- ============================================================
-- OPTION B: Migration from existing Razorpay table
-- Uncomment and run ONLY if table already exists
-- ============================================================
-- ALTER TABLE donations
--     ADD COLUMN IF NOT EXISTS transaction_id   VARCHAR(100) DEFAULT NULL AFTER currency,
--     ADD COLUMN IF NOT EXISTS order_id         VARCHAR(100) DEFAULT NULL AFTER transaction_id,
--     ADD COLUMN IF NOT EXISTS payment_gateway  VARCHAR(50)  DEFAULT 'CCAvenue' AFTER payment_status,
--     ADD COLUMN IF NOT EXISTS transaction_date DATE         DEFAULT NULL AFTER payment_gateway,
--     ADD COLUMN IF NOT EXISTS transaction_time TIME         DEFAULT NULL AFTER transaction_date;
-- ALTER TABLE donations
--     DROP COLUMN IF EXISTS razorpay_order_id,
--     DROP COLUMN IF EXISTS razorpay_payment_id,
--     DROP COLUMN IF EXISTS razorpay_signature;
