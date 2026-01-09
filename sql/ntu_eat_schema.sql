-- ===============================================
-- NTU-EAT Database Schema
-- ===============================================

CREATE DATABASE IF NOT EXISTS ntu_eat CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE ntu_eat;

-- -----------------------------
-- USERS TABLE
-- -----------------------------
CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(30),
  password_hash VARCHAR(255) NOT NULL,
  address TEXT,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- -----------------------------
-- MENU TABLE
-- -----------------------------
CREATE TABLE menu_items (
  item_id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(100) NOT NULL,
  price DECIMAL(6,2) NOT NULL,
  is_available BOOLEAN DEFAULT TRUE
);

-- -----------------------------
-- ORDERS TABLE
-- -----------------------------
CREATE TABLE orders (
  order_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total_price DECIMAL(8,2) NOT NULL,
  order_status ENUM('Pending','Preparing','Ready','Completed','Cancelled') DEFAULT 'Pending',
  order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
);

-- -----------------------------
-- ORDER ITEMS TABLE
-- -----------------------------
CREATE TABLE order_items (
  order_item_id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  item_id INT NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  subtotal DECIMAL(8,2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
  FOREIGN KEY (item_id) REFERENCES menu_items(item_id)
);

-- -----------------------------
-- ADMIN LOGS TABLE
-- -----------------------------
CREATE TABLE admin_logs (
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
