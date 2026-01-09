-- extends the existing NTU-EAT database with tables needed for the Smart Food Recommendation System without modifying existing tables.

USE ntu_eat;

-- USER PREFERENCES & DIETARY RESTRICTIONS


-- Table to store user dietary preferences and restrictions
CREATE TABLE IF NOT EXISTS user_preferences (
    preference_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    dietary_restrictions JSON, -- ['vegetarian', 'halal', 'gluten-free', etc.]
    spice_level ENUM('mild', 'medium', 'spicy', 'extra-spicy') DEFAULT 'medium',
    budget_min DECIMAL(6,2) DEFAULT 2.00,
    budget_max DECIMAL(6,2) DEFAULT 10.00,
    preferred_categories JSON, -- ['Chinese Food', 'Western', etc.]
    allergies JSON, -- ['nuts', 'dairy', 'shellfish', etc.]
    favorite_cuisines JSON,
    meal_frequency JSON, -- {'breakfast': 2, 'lunch': 5, 'dinner': 4} per week
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user_preferences (user_id)
);


-- ENHANCED MENU ITEMS & ANALYTICS


-- Extended menu item information for better recommendations
CREATE TABLE IF NOT EXISTS menu_item_details (
    detail_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    description TEXT,
    ingredients JSON, -- ['chicken', 'rice', 'soy sauce', etc.]
    nutritional_info JSON, -- {'calories': 650, 'protein': 35, 'carbs': 80, etc.}
    preparation_time INT DEFAULT 15, -- minutes
    dietary_tags JSON, -- ['halal', 'vegetarian', 'gluten-free', etc.]
    spice_level ENUM('none', 'mild', 'medium', 'spicy', 'extra-spicy') DEFAULT 'none',
    cuisine_origin VARCHAR(50), -- 'Chinese', 'Malay', 'Indian', etc.
    seasonal_availability JSON, -- ['spring', 'summer', 'autumn', 'winter']
    popularity_score DECIMAL(3,2) DEFAULT 0.00, -- 0.00 to 1.00
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id) ON DELETE CASCADE,
    INDEX idx_menu_details (item_id),
    INDEX idx_cuisine_origin (cuisine_origin),
    INDEX idx_dietary_tags (dietary_tags)
);


-- ORDER ANALYTICS & FEEDBACK


-- Enhanced order tracking for recommendation analytics
CREATE TABLE IF NOT EXISTS order_analytics (
    analytics_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    user_id INT NOT NULL,
    order_hour TINYINT, -- 0-23, hour of order
    order_day_of_week TINYINT, -- 1-7, day of week
    order_month TINYINT, -- 1-12
    weather_condition VARCHAR(50), -- 'sunny', 'rainy', 'cloudy', etc.
    is_group_order BOOLEAN DEFAULT FALSE,
    delivery_location VARCHAR(100),
    total_items INT DEFAULT 1,
    average_item_price DECIMAL(6,2),
    order_completion_time INT, -- minutes from order to completion
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_order_analytics_user (user_id),
    INDEX idx_order_analytics_time (order_hour, order_day_of_week),
    INDEX idx_order_analytics_date (created_at)
);

-- User feedback and ratings for orders
CREATE TABLE IF NOT EXISTS order_feedback (
    feedback_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    user_id INT NOT NULL,
    overall_rating TINYINT CHECK (overall_rating BETWEEN 1 AND 5),
    food_quality_rating TINYINT CHECK (food_quality_rating BETWEEN 1 AND 5),
    delivery_rating TINYINT CHECK (delivery_rating BETWEEN 1 AND 5),
    value_rating TINYINT CHECK (value_rating BETWEEN 1 AND 5),
    comments TEXT,
    would_recommend BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    UNIQUE KEY unique_order_feedback (order_id, user_id),
    INDEX idx_feedback_rating (overall_rating),
    INDEX idx_feedback_user (user_id)
);

-- Individual item ratings within orders
CREATE TABLE IF NOT EXISTS item_feedback (
    item_feedback_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT NOT NULL,
    user_id INT NOT NULL,
    rating TINYINT CHECK (rating BETWEEN 1 AND 5),
    taste_notes JSON, -- ['too-salty', 'perfect-spice', 'fresh', etc.]
    portion_satisfaction ENUM('too-small', 'just-right', 'too-large'),
    would_order_again BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_item_feedback (item_id, rating),
    INDEX idx_item_feedback_user (user_id)
);

-- ===============================================
-- RECOMMENDATION ENGINE DATA
-- ===============================================

-- Store ML model recommendations for users
CREATE TABLE IF NOT EXISTS user_recommendations (
    recommendation_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    item_id INT NOT NULL,
    recommendation_score DECIMAL(4,3), -- 0.000 to 1.000
    recommendation_reason VARCHAR(255), -- 'Based on order history', 'Similar users liked', etc.
    algorithm_used VARCHAR(50), -- 'collaborative_filtering', 'content_based', etc.
    time_context ENUM('breakfast', 'lunch', 'afternoon', 'dinner', 'supper'),
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    is_clicked BOOLEAN DEFAULT FALSE,
    is_ordered BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id) ON DELETE CASCADE,
    INDEX idx_user_recommendations (user_id, recommendation_score DESC),
    INDEX idx_recommendations_time (time_context),
    INDEX idx_recommendations_expire (expires_at)
);

-- Track trending items and popularity metrics
CREATE TABLE IF NOT EXISTS item_popularity_metrics (
    metric_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    date_recorded DATE NOT NULL,
    hour_recorded TINYINT, -- for hourly tracking
    order_count INT DEFAULT 0,
    unique_customers INT DEFAULT 0,
    total_revenue DECIMAL(8,2) DEFAULT 0.00,
    average_rating DECIMAL(3,2),
    growth_rate DECIMAL(5,2), -- percentage growth from previous period
    trend_direction ENUM('up', 'down', 'stable') DEFAULT 'stable',
    popularity_rank INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id) ON DELETE CASCADE,
    UNIQUE KEY unique_item_date_hour (item_id, date_recorded, hour_recorded),
    INDEX idx_popularity_date (date_recorded),
    INDEX idx_popularity_rank (popularity_rank),
    INDEX idx_trending (trend_direction, growth_rate)
);

-- ===============================================
-- USER BEHAVIOR & INTERACTION TRACKING
-- ===============================================

-- Track user interactions for ML model training
CREATE TABLE IF NOT EXISTS user_interactions (
    interaction_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    session_id VARCHAR(100),
    action_type ENUM('view', 'click', 'add_to_cart', 'remove_from_cart', 'order', 'rate', 'search') NOT NULL,
    item_id INT,
    search_query VARCHAR(255),
    page_context VARCHAR(50), -- 'menu', 'recommendations', 'trending', etc.
    time_spent_seconds INT,
    device_type ENUM('mobile', 'tablet', 'desktop'),
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id) ON DELETE SET NULL,
    INDEX idx_interactions_user (user_id, created_at),
    INDEX idx_interactions_action (action_type),
    INDEX idx_interactions_item (item_id),
    INDEX idx_interactions_session (session_id)
);

-- User similarity matrix for collaborative filtering
CREATE TABLE IF NOT EXISTS user_similarity (
    similarity_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id_1 INT NOT NULL,
    user_id_2 INT NOT NULL,
    similarity_score DECIMAL(4,3), -- 0.000 to 1.000
    common_orders INT DEFAULT 0,
    calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id_1) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id_2) REFERENCES users(user_id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_pair (LEAST(user_id_1, user_id_2), GREATEST(user_id_1, user_id_2)),
    INDEX idx_similarity_score (similarity_score DESC),
    INDEX idx_similarity_user1 (user_id_1),
    INDEX idx_similarity_user2 (user_id_2)
);

-- MACHINE LEARNING MODEL METADATA


-- Store ML model performance metrics and versions
CREATE TABLE IF NOT EXISTS ml_model_metadata (
    model_id INT AUTO_INCREMENT PRIMARY KEY,
    model_name VARCHAR(100) NOT NULL,
    model_version VARCHAR(50) NOT NULL,
    model_type ENUM('collaborative_filtering', 'content_based', 'hybrid', 'deep_learning') NOT NULL,
    training_data_size INT,
    accuracy_score DECIMAL(4,3),
    precision_score DECIMAL(4,3),
    recall_score DECIMAL(4,3),
    f1_score DECIMAL(4,3),
    parameters JSON, -- model hyperparameters
    training_duration_minutes INT,
    is_active BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_retrained TIMESTAMP NULL,
    INDEX idx_model_active (is_active),
    INDEX idx_model_performance (accuracy_score DESC)
);

-- ===============================================
-- VIEWS FOR COMMON QUERIES
-- ===============================================

-- View for user recommendation dashboard
CREATE OR REPLACE VIEW user_recommendation_dashboard AS
SELECT 
    u.user_id,
    u.name,
    u.email,
    COUNT(DISTINCT o.order_id) as total_orders,
    COUNT(DISTINCT oi.item_id) as unique_items_ordered,
    AVG(of.overall_rating) as average_rating_given,
    MAX(o.order_date) as last_order_date,
    up.dietary_restrictions,
    up.spice_level,
    up.budget_min,
    up.budget_max
FROM users u
LEFT JOIN orders o ON u.user_id = o.user_id
LEFT JOIN order_items oi ON o.order_id = oi.order_id
LEFT JOIN order_feedback of ON o.order_id = of.order_id
LEFT JOIN user_preferences up ON u.user_id = up.user_id
GROUP BY u.user_id;

-- View for trending items analysis
CREATE OR REPLACE VIEW trending_items_analysis AS
SELECT 
    mi.item_id,
    mi.name,
    mi.category,
    mi.price,
    COUNT(DISTINCT oi.order_id) as total_orders,
    COUNT(DISTINCT o.user_id) as unique_customers,
    SUM(oi.subtotal) as total_revenue,
    AVG(if_.rating) as average_rating,
    COUNT(if_.rating) as rating_count,
    ipm.trend_direction,
    ipm.growth_rate,
    ipm.popularity_rank
FROM menu_items mi
LEFT JOIN order_items oi ON mi.item_id = oi.item_id
LEFT JOIN orders o ON oi.order_id = o.order_id
LEFT JOIN item_feedback if_ ON mi.item_id = if_.item_id
LEFT JOIN item_popularity_metrics ipm ON mi.item_id = ipm.item_id AND ipm.date_recorded = CURDATE()
WHERE o.order_date >= DATE_SUB(NOW(), INTERVAL 30 DAY) -- Last 30 days
GROUP BY mi.item_id
ORDER BY total_orders DESC;

-- SAMPLE DATA INSERTION

-- Insert sample user preferences
INSERT IGNORE INTO user_preferences (user_id, dietary_restrictions, spice_level, budget_min, budget_max, preferred_categories, allergies)
VALUES 
(1, '["vegetarian"]', 'medium', 3.00, 8.00, '["Chinese Food", "Western"]', '["nuts"]'),
(1, '["halal", "spicy"]', 'spicy', 2.00, 10.00, '["Indian Food", "Malaysian Food"]', '[]');

-- Insert sample menu item details for existing items
INSERT IGNORE INTO menu_item_details (item_id, description, ingredients, nutritional_info, preparation_time, dietary_tags, spice_level, cuisine_origin)
SELECT 
    item_id,
    CONCAT('Delicious ', name, ' prepared fresh daily'),
    CASE 
        WHEN name LIKE '%Chicken%' THEN '["chicken", "rice", "soy sauce", "ginger"]'
        WHEN name LIKE '%Fish%' THEN '["fish", "vegetables", "herbs"]'
        WHEN name LIKE '%Curry%' THEN '["vegetables", "curry spices", "coconut milk"]'
        ELSE '["mixed ingredients"]'
    END,
    '{"calories": 500, "protein": 25, "carbs": 50, "fat": 15}',
    FLOOR(10 + RAND() * 20), -- 10-30 minutes
    CASE 
        WHEN name LIKE '%Vegetarian%' OR category = 'Vegetarian' THEN '["vegetarian"]'
        WHEN category = 'Muslim Food' THEN '["halal"]'
        ELSE '[]'
    END,
    CASE 
        WHEN name LIKE '%Curry%' OR name LIKE '%Spicy%' THEN 'spicy'
        WHEN name LIKE '%Mild%' THEN 'mild'
        ELSE 'medium'
    END,
    CASE 
        WHEN category LIKE '%Chinese%' THEN 'Chinese'
        WHEN category LIKE '%Indian%' OR category = 'Muslim Food' THEN 'Indian'
        WHEN category LIKE '%Western%' THEN 'Western'
        ELSE 'Local'
    END
FROM menu_items
WHERE item_id <= 20; -- Only for first 20 items

-- ===============================================
-- TRIGGERS FOR AUTOMATIC DATA UPDATES
-- ===============================================

-- Trigger to automatically update popularity metrics when new orders are placed
DELIMITER $$

CREATE TRIGGER after_order_insert 
AFTER INSERT ON orders
FOR EACH ROW
BEGIN
    -- Update daily metrics for items in this order
    INSERT INTO order_analytics (order_id, user_id, order_hour, order_day_of_week, order_month, total_items)
    SELECT 
        NEW.order_id,
        NEW.user_id,
        HOUR(NEW.order_date),
        DAYOFWEEK(NEW.order_date),
        MONTH(NEW.order_date),
        (SELECT COUNT(*) FROM order_items WHERE order_id = NEW.order_id)
    ON DUPLICATE KEY UPDATE
        order_hour = VALUES(order_hour);
END$$

-- Trigger to update item popularity when order items are added
CREATE TRIGGER after_order_item_insert
AFTER INSERT ON order_items
FOR EACH ROW
BEGIN
    -- Update or insert daily popularity metrics
    INSERT INTO item_popularity_metrics (item_id, date_recorded, order_count, total_revenue)
    VALUES (NEW.item_id, CURDATE(), 1, NEW.subtotal)
    ON DUPLICATE KEY UPDATE
        order_count = order_count + 1,
        total_revenue = total_revenue + NEW.subtotal;
END$$

DELIMITER ;

-- ===============================================
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- ===============================================

-- Additional indexes for better query performance
CREATE INDEX idx_orders_date_user ON orders(order_date, user_id);
CREATE INDEX idx_order_items_item_order ON order_items(item_id, order_id);
CREATE INDEX idx_menu_items_category_price ON menu_items(category, price);

-- ===============================================
-- STORED PROCEDURES FOR COMMON OPERATIONS
-- ===============================================

DELIMITER $$

-- Get personalized recommendations for a user
CREATE PROCEDURE GetUserRecommendations(IN p_user_id INT, IN p_limit INT DEFAULT 10)
BEGIN
    SELECT 
        ur.item_id,
        mi.name,
        mi.category,
        mi.price,
        ur.recommendation_score,
        ur.recommendation_reason,
        mid.description,
        COALESCE(AVG(if_.rating), 0) as avg_rating
    FROM user_recommendations ur
    JOIN menu_items mi ON ur.item_id = mi.item_id
    LEFT JOIN menu_item_details mid ON mi.item_id = mid.item_id
    LEFT JOIN item_feedback if_ ON mi.item_id = if_.item_id
    WHERE ur.user_id = p_user_id 
        AND (ur.expires_at IS NULL OR ur.expires_at > NOW())
        AND mi.is_available = TRUE
    GROUP BY ur.item_id
    ORDER BY ur.recommendation_score DESC
    LIMIT p_limit;
END$$

-- Get trending items for a specific time period
CREATE PROCEDURE GetTrendingItems(IN p_days INT DEFAULT 7, IN p_limit INT DEFAULT 10)
BEGIN
    SELECT 
        mi.item_id,
        mi.name,
        mi.category,
        mi.price,
        COUNT(DISTINCT oi.order_id) as order_count,
        SUM(oi.subtotal) as revenue,
        AVG(if_.rating) as avg_rating,
        ipm.trend_direction,
        ipm.growth_rate
    FROM menu_items mi
    JOIN order_items oi ON mi.item_id = oi.item_id
    JOIN orders o ON oi.order_id = o.order_id
    LEFT JOIN item_feedback if_ ON mi.item_id = if_.item_id
    LEFT JOIN item_popularity_metrics ipm ON mi.item_id = ipm.item_id AND ipm.date_recorded = CURDATE()
    WHERE o.order_date >= DATE_SUB(NOW(), INTERVAL p_days DAY)
        AND mi.is_available = TRUE
    GROUP BY mi.item_id
    ORDER BY order_count DESC, avg_rating DESC
    LIMIT p_limit;
END$$

DELIMITER ;

-- ===============================================
-- COMPLETION MESSAGE
-- ===============================================

SELECT 'Smart Recommendation System database schema has been successfully created!' as message;