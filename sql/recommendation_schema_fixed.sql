-- ===============================================
-- NTU-EAT Smart Recommendation System - Database Schema Extensions
-- ===============================================

USE ntu_eat;

-- USER PREFERENCES & DIETARY RESTRICTIONS
CREATE TABLE IF NOT EXISTS user_preferences (
    preference_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    dietary_restrictions JSON,
    spice_level ENUM('mild', 'medium', 'spicy', 'extra-spicy') DEFAULT 'medium',
    budget_min DECIMAL(6,2) DEFAULT 2.00,
    budget_max DECIMAL(6,2) DEFAULT 10.00,
    preferred_categories JSON,
    allergies JSON,
    favorite_cuisines JSON,
    meal_frequency JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_user_preferences (user_id)
);

-- Extended menu item information
CREATE TABLE IF NOT EXISTS menu_item_details (
    detail_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    description TEXT,
    ingredients JSON,
    nutritional_info JSON,
    preparation_time INT DEFAULT 15,
    dietary_tags JSON,
    spice_level ENUM('none', 'mild', 'medium', 'spicy', 'extra-spicy') DEFAULT 'none',
    cuisine_origin VARCHAR(50),
    seasonal_availability JSON,
    popularity_score DECIMAL(3,2) DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id) ON DELETE CASCADE,
    INDEX idx_menu_details (item_id),
    INDEX idx_cuisine_origin (cuisine_origin)
);

-- Enhanced order tracking
CREATE TABLE IF NOT EXISTS order_analytics (
    analytics_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    user_id INT NOT NULL,
    order_hour TINYINT,
    order_day_of_week TINYINT,
    order_month TINYINT,
    weather_condition VARCHAR(50),
    is_group_order BOOLEAN DEFAULT FALSE,
    delivery_location VARCHAR(100),
    total_items INT DEFAULT 1,
    average_item_price DECIMAL(6,2),
    order_completion_time INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_order_analytics_user (user_id),
    INDEX idx_order_analytics_time (order_hour, order_day_of_week),
    INDEX idx_order_analytics_date (created_at)
);

-- User feedback and ratings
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

-- Individual item ratings
CREATE TABLE IF NOT EXISTS item_feedback (
    item_feedback_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT NOT NULL,
    user_id INT NOT NULL,
    rating TINYINT CHECK (rating BETWEEN 1 AND 5),
    taste_notes JSON,
    portion_satisfaction ENUM('too-small', 'just-right', 'too-large'),
    would_order_again BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(order_id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_item_feedback (item_id, rating),
    INDEX idx_item_feedback_user (user_id)
);

-- ML model recommendations
CREATE TABLE IF NOT EXISTS user_recommendations (
    recommendation_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    item_id INT NOT NULL,
    recommendation_score DECIMAL(4,3),
    recommendation_reason VARCHAR(255),
    algorithm_used VARCHAR(50),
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

-- Trending items tracking
CREATE TABLE IF NOT EXISTS item_popularity_metrics (
    metric_id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT NOT NULL,
    date_recorded DATE NOT NULL,
    hour_recorded TINYINT,
    order_count INT DEFAULT 0,
    unique_customers INT DEFAULT 0,
    total_revenue DECIMAL(8,2) DEFAULT 0.00,
    average_rating DECIMAL(3,2),
    growth_rate DECIMAL(5,2),
    trend_direction ENUM('up', 'down', 'stable') DEFAULT 'stable',
    popularity_rank INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id) REFERENCES menu_items(item_id) ON DELETE CASCADE,
    UNIQUE KEY unique_item_date_hour (item_id, date_recorded, hour_recorded),
    INDEX idx_popularity_date (date_recorded),
    INDEX idx_popularity_rank (popularity_rank),
    INDEX idx_trending (trend_direction, growth_rate)
);

-- User interaction tracking
CREATE TABLE IF NOT EXISTS user_interactions (
    interaction_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    session_id VARCHAR(100),
    action_type ENUM('view', 'click', 'add_to_cart', 'remove_from_cart', 'order', 'rate', 'search') NOT NULL,
    item_id INT,
    search_query VARCHAR(255),
    page_context VARCHAR(50),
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

-- User similarity for collaborative filtering
CREATE TABLE IF NOT EXISTS user_similarity (
    similarity_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id_1 INT NOT NULL,
    user_id_2 INT NOT NULL,
    similarity_score DECIMAL(4,3),
    common_orders INT DEFAULT 0,
    calculated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id_1) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id_2) REFERENCES users(user_id) ON DELETE CASCADE,
    INDEX idx_similarity_score (similarity_score DESC),
    INDEX idx_similarity_user1 (user_id_1),
    INDEX idx_similarity_user2 (user_id_2)
);

-- ML model metadata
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
    parameters JSON,
    training_duration_minutes INT,
    is_active BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_retrained TIMESTAMP NULL,
    INDEX idx_model_active (is_active),
    INDEX idx_model_performance (accuracy_score DESC)
);

-- Additional indexes for performance
CREATE INDEX IF NOT EXISTS idx_orders_date_user ON orders(order_date, user_id);
CREATE INDEX IF NOT EXISTS idx_menu_items_category_price ON menu_items(category, price);

SELECT 'Smart Recommendation System database schema created successfully!' as message;
