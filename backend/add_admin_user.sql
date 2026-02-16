-- Add role column to users table and create admin user
-- Run this in Supabase SQL Editor

-- Add role column if it doesn't exist
ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'user' CHECK (role IN ('user', 'admin'));

-- Create admin user (password: Admin@123)
-- Note: You'll need to hash the password using bcrypt
-- The password hash for 'Admin@123' is pre-calculated below
-- Or use the Node.js script to create it properly

INSERT INTO users (email, password_hash, name, role)
VALUES (
  'admin@admin.com',
  '$2a$10$rK8X8X8X8X8X8X8X8X8Xe8X8X8X8X8X8X8X8X8X8X8X8X8X8X8X8X', -- This needs to be the actual bcrypt hash
  'Admin User',
  'admin'
)
ON CONFLICT (email) DO UPDATE SET role = 'admin';

-- Verify admin user was created
SELECT id, email, name, role FROM users WHERE email = 'admin@admin.com';

