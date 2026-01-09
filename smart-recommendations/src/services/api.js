// API service for connecting with existing PHP backend and future ML services
class RecommendationAPI {
  constructor() {
    this.baseURL = window.location.origin; // Use same domain as NTU-EAT
    this.mlServiceURL = 'http://localhost:5000'; // Python ML service
  }

  // Generic fetch wrapper with error handling
  async fetchWithErrorHandling(url, options = {}) {
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // ===== USER PREFERENCES =====
  
  async getUserPreferences(userId) {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/user-preferences.php?user_id=${userId}`
    );
  }

  async updateUserPreferences(userId, preferences) {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/user-preferences.php`,
      {
        method: 'POST',
        body: JSON.stringify({ user_id: userId, preferences }),
      }
    );
  }

  // ===== SMART RECOMMENDATIONS =====
  
  async getPersonalizedRecommendations(userId, filters = {}) {
    const params = new URLSearchParams({
      user_id: userId,
      ...filters,
    });

    // First try to get from ML service
    try {
      const mlRecommendations = await this.fetchWithErrorHandling(
        `${this.mlServiceURL}/api/recommendations?${params}`
      );
      return mlRecommendations;
    } catch (error) {
      console.warn('ML service unavailable, falling back to PHP backend');
      
      // Fallback to PHP-based recommendations
      return this.fetchWithErrorHandling(
        `${this.baseURL}/api/recommendations.php?${params}`
      );
    }
  }

  async getTimeBasedSuggestions(timeSlot, userId = null) {
    const params = new URLSearchParams({
      time_slot: timeSlot,
      ...(userId && { user_id: userId }),
    });

    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/time-based-suggestions.php?${params}`
    );
  }

  // ===== TRENDING ANALYTICS =====
  
  async getTrendingItems(timeframe = 'today', limit = 10) {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/trending.php?timeframe=${timeframe}&limit=${limit}`
    );
  }

  async getPopularityStats() {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/popularity-stats.php`
    );
  }

  // ===== ORDER HISTORY ANALYTICS =====
  
  async getUserOrderHistory(userId, limit = 20) {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/order-history.php?user_id=${userId}&limit=${limit}`
    );
  }

  async updateOrderFeedback(orderId, rating, feedback = '') {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/order-feedback.php`,
      {
        method: 'POST',
        body: JSON.stringify({ order_id: orderId, rating, feedback }),
      }
    );
  }

  // ===== MENU ITEMS & ANALYTICS =====
  
  async getEnhancedMenuItems(filters = {}) {
    const params = new URLSearchParams(filters);
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/enhanced-menu.php?${params}`
    );
  }

  async getItemAnalytics(itemId) {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/item-analytics.php?item_id=${itemId}`
    );
  }

  // ===== SIMILARITY & COLLABORATIVE FILTERING =====
  
  async getSimilarUsers(userId) {
    try {
      return await this.fetchWithErrorHandling(
        `${this.mlServiceURL}/api/similar-users?user_id=${userId}`
      );
    } catch (error) {
      // Fallback to simple PHP-based similarity
      return this.fetchWithErrorHandling(
        `${this.baseURL}/api/similar-users.php?user_id=${userId}`
      );
    }
  }

  async getItemSimilarity(itemId, limit = 5) {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/similar-items.php?item_id=${itemId}&limit=${limit}`
    );
  }

  // ===== REAL-TIME FEATURES =====
  
  async getRealtimeStats() {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/realtime-stats.php`
    );
  }

  async logUserInteraction(userId, action, itemId = null, metadata = {}) {
    return this.fetchWithErrorHandling(
      `${this.baseURL}/api/log-interaction.php`,
      {
        method: 'POST',
        body: JSON.stringify({
          user_id: userId,
          action,
          item_id: itemId,
          metadata,
          timestamp: new Date().toISOString(),
        }),
      }
    );
  }

  // ===== MACHINE LEARNING SERVICE METHODS =====
  
  async trainUserModel(userId) {
    try {
      return await this.fetchWithErrorHandling(
        `${this.mlServiceURL}/api/train-model`,
        {
          method: 'POST',
          body: JSON.stringify({ user_id: userId }),
        }
      );
    } catch (error) {
      console.warn('ML training service unavailable');
      return { success: false, error: error.message };
    }
  }

  async getModelMetrics(userId) {
    try {
      return await this.fetchWithErrorHandling(
        `${this.mlServiceURL}/api/model-metrics?user_id=${userId}`
      );
    } catch (error) {
      return { accuracy: 0, confidence: 0, last_updated: null };
    }
  }
}

// Create a singleton instance
const recommendationAPI = new RecommendationAPI();

// Export individual methods for easier importing
export const {
  getUserPreferences,
  updateUserPreferences,
  getPersonalizedRecommendations,
  getTimeBasedSuggestions,
  getTrendingItems,
  getPopularityStats,
  getUserOrderHistory,
  updateOrderFeedback,
  getEnhancedMenuItems,
  getItemAnalytics,
  getSimilarUsers,
  getItemSimilarity,
  getRealtimeStats,
  logUserInteraction,
  trainUserModel,
  getModelMetrics,
} = recommendationAPI;

export default recommendationAPI;