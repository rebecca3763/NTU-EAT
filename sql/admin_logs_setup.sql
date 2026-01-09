-- ===============================================
-- Admin Logs Table Enhancement
-- Run this script to ensure admin_logs table exists with proper structure
-- ===============================================

USE ntu_eat;

-- Create admin_logs table if it doesn't exist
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

-- Add additional columns if they don't exist (for future enhancement)
ALTER TABLE admin_logs 
ADD COLUMN IF NOT EXISTS ip_address VARCHAR(45) NULL AFTER timestamp,
ADD COLUMN IF NOT EXISTS user_agent TEXT NULL AFTER ip_address;

-- Insert sample admin log entry (optional)
INSERT INTO admin_logs (admin_id, action, timestamp) 
VALUES (NULL, 'Admin logging system initialized', NOW())
ON DUPLICATE KEY UPDATE action = action;

-- Show current admin_logs structure
DESCRIBE admin_logs;

-- Show recent admin logs
SELECT 
  al.log_id,
  al.action,
  al.timestamp,
  COALESCE(u.name, 'System') AS admin_name,
  COALESCE(u.email, 'system@ntu-eat.com') AS admin_email
FROM admin_logs al
LEFT JOIN users u ON u.user_id = al.admin_id
ORDER BY al.timestamp DESC
LIMIT 10;