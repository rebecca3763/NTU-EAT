-- ===============================================
-- NTU-EAT Database Initial Data
-- ===============================================
USE ntu_eat;

-- -----------------------------
-- DEFAULT ADMIN ACCOUNT
-- -----------------------------
INSERT INTO users (name, email, phone, password_hash, role)
VALUES
('Administrator', 'admin@ntueat.com', '+65 9123 4567', SHA2('admin123', 256), 'admin');

-- -----------------------------
-- SAMPLE MENU ITEMS
-- -----------------------------
INSERT INTO menu_items (name, category, price) VALUES
('Curry Chicken', 'Nasi Padang', 2.00),
('Fried Fish', 'Nasi Padang', 2.50),
('Fried Rice', 'Mini Wok', 3.00),
('Hor Fun', 'Mini Wok', 4.00),
('Nasi Lemak', 'Muslim Food', 3.00),
('Mee Rebus', 'Muslim Food', 2.50),
('Yong Tau Foo', 'Go Makan', 4.00),
('Fish Soup', 'Fish Soup & Ban Mian', 4.00),
('Papaya Juice', 'Fruit', 1.50),
('Milo', 'Hot/Cold Drinks', 0.70),
('Salad Bowl', 'Sandwiches and Salad Bar', 4.50),
('Chicken Chop', 'Western Food', 4.30),
('Seafood Pao Fan', 'Seafood Pao Fan / Mee', 5.80),
('Steamed Rice', 'Chinese Food (Mixed Rice)', 0.50),
('Minced Meat Noodle', 'Noodle', 4.50);

-- -----------------------------
-- SAMPLE ORDER (linking items)
-- -----------------------------
-- Example: order placed by admin for testing
INSERT INTO orders (user_id, total_price, order_status)
VALUES (1, 7.30, 'Completed');

INSERT INTO order_items (order_id, item_id, quantity, subtotal)
VALUES
(1, 1, 1, 2.00),  -- Curry Chicken
(1, 10, 1, 0.70), -- Milo
(1, 14, 1, 4.50); -- Steamed Rice
