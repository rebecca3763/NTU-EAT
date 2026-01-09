import React from 'react';
import { menuItems } from '../data/menuData';

const SmartRecommendations = ({ filters }) => {
  // Filter menu items based on preferences
  const getFilteredItems = () => {
    return menuItems.filter(item => {
      // Category filter
      if (filters.category !== 'All' && item.category !== filters.category) {
        return false;
      }

      // Budget filter
      if (item.price > filters.budget[1]) {
        return false;
      }

      // Dietary filters
      if (filters.dietary.length > 0) {
        const hasMatchingTag = filters.dietary.some(diet => item.tags.includes(diet));
        if (!hasMatchingTag) return false;
      }

      // Spice filter
      if (filters.spiceLevel === 'mild' && item.tags.includes('spicy')) {
        return false;
      }
      if (filters.spiceLevel === 'spicy' && !item.tags.includes('spicy')) {
        // Allow non-spicy items when spicy is selected, just prioritize spicy ones
      }

      return true;
    }).sort((a, b) => b.popularity - a.popularity).slice(0, 6);
  };

  const filteredItems = getFilteredItems();

  return (
    <div style={{
      background: '#E8F5E9',
      borderRadius: '12px',
      padding: '2rem',
      marginBottom: '2rem',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.08)'
    }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem', color: '#2D6A4F' }}>
          AI-Powered Recommendations
        </h2>
        <p style={{ color: '#6C757D' }}>
          Based on your preferences, we recommend these dishes ({filteredItems.length} items)
        </p>
      </div>

      {filteredItems.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: 'white',
          borderRadius: '8px'
        }}>
          <p style={{ fontSize: '1.125rem', color: '#6C757D' }}>
            No items match your current filters. Try adjusting your preferences!
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredItems.map((item) => (
            <div
              key={item.id}
              style={{
                background: 'white',
                borderRadius: '12px',
                padding: '1.5rem',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Popularity Badge */}
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: '#FF8C42',
                color: 'white',
                padding: '0.25rem 0.75rem',
                borderRadius: '12px',
                fontSize: '0.75rem',
                fontWeight: '600'
              }}>
                {item.popularity}% Match
              </div>

              {/* Item Name */}
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: '#2D6A4F',
                marginBottom: '0.5rem',
                marginTop: '0.5rem'
              }}>
                {item.name}
              </h3>

              {/* Category */}
              <p style={{
                color: '#6C757D',
                fontSize: '0.875rem',
                marginBottom: '1rem'
              }}>
                {item.category}
              </p>

              {/* Tags */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '1rem'
              }}>
                {item.tags.map((tag, index) => (
                  <span
                    key={index}
                    style={{
                      background: '#E8F5E9',
                      color: '#2D6A4F',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: '500',
                      textTransform: 'capitalize'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Price and Action */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginTop: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid #DEE2E6'
              }}>
                <span style={{
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: '#2D6A4F'
                }}>
                  ${item.price.toFixed(2)}
                </span>
                <button style={{
                  background: '#2D6A4F',
                  color: 'white',
                  padding: '0.5rem 1.25rem',
                  borderRadius: '6px',
                  border: 'none',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}>
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SmartRecommendations;
