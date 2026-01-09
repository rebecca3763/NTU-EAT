-- ===============================================
-- Admin Logs Table Update Script
-- Run this to upgrade existing admin_logs table to enhanced version
-- ===============================================

USE ntu_eat;

-- Check if admin_logs table exists, if not create it with full structure
CREATE TABLE IF NOT EXISTS admin_logs (
  log_id INT AUTO_INCREMENT PRIMARY KEY,
  admin_id INT NULL,
  action TEXT NOT NULL,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45) NULL,
  user_agent TEXT NULL,
  FOREIGN KEY (admin_id) REFERENCES users(user_id) ON DELETE SET NULL,
  INDEX idx_admin_id (admin_id),
  INDEX idx_timestamp (timestamp)
);

-- If table exists but missing new columns, add them
-- Change action column from VARCHAR(255) to TEXT for longer messages
ALTER TABLE admin_logs MODIFY COLUMN action TEXT NOT NULL;

-- Add ip_address column if it doesn't exist
ALTER TABLE admin_logs 
ADD COLUMN IF NOT EXISTS ip_address VARCHAR(45) NULL AFTER timestamp;

-- Add user_agent column if it doesn't exist  
ALTER TABLE admin_logs 
ADD COLUMN IF NOT EXISTS user_agent TEXT NULL AFTER ip_address;

-- Update foreign key constraint to handle deletion properly
-- Drop existing foreign key if it exists
ALTER TABLE admin_logs DROP FOREIGN KEY IF EXISTS admin_logs_ibfk_1;

-- Add proper foreign key constraint
ALTER TABLE admin_logs 
ADD CONSTRAINT fk_admin_logs_user_id 
FOREIGN KEY (admin_id) REFERENCES users(user_id) ON DELETE SET NULL;

-- Add indexes for better performance
ALTER TABLE admin_logs 
ADD INDEX IF NOT EXISTS idx_admin_id (admin_id),
ADD INDEX IF NOT EXISTS idx_timestamp (timestamp);

-- Insert initialization log entry
INSERT INTO admin_logs (admin_id, action, timestamp) 
VALUES (NULL, 'Admin logging system upgraded/initialized', NOW())
ON DUPLICATE KEY UPDATE action = 'Admin logging system re-initialized';

-- Display current table structure
DESCRIBE admin_logs;

-- Show sample data
SELECT 
  al.log_id,
  al.action,
  al.timestamp,
  COALESCE(u.name, 'System') AS admin_name,
  COALESCE(u.email, 'system@ntu-eat.com') AS admin_email,
  al.ip_address,
  LEFT(al.user_agent, 50) AS user_agent_preview
FROM admin_logs al
LEFT JOIN users u ON u.user_id = al.admin_id
ORDER BY al.timestamp DESC
LIMIT 5;

-- Show total log count
SELECT COUNT(*) AS total_admin_logs FROM admin_logs;