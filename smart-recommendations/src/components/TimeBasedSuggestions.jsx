import React from 'react';
import { menuItems } from '../data/menuData';

const TimeBasedSuggestions = ({ filters }) => {
  // Get current hour for time-based suggestions
  const currentHour = new Date().getHours();

  // Define time slots with appropriate categories
  const timeSlots = [
    {
      time: 'Breakfast (7AM - 10AM)',
      period: 'breakfast',
      active: currentHour >= 7 && currentHour < 10,
      categories: ['Sandwiches', 'Beverages', 'Fruit']
    },
    {
      time: 'Lunch (11AM - 2PM)',
      period: 'lunch',
      active: currentHour >= 11 && currentHour < 14,
      categories: ['Nasi Padang', 'Chinese Food', 'Muslim Food', 'Western Food']
    },
    {
      time: 'Afternoon (2PM - 5PM)',
      period: 'afternoon',
      active: currentHour >= 14 && currentHour < 17,
      categories: ['Beverages', 'Fruit', 'Sandwiches']
    },
    {
      time: 'Dinner (5PM - 8PM)',
      period: 'dinner',
      active: currentHour >= 17 && currentHour < 20,
      categories: ['Fish Soup', 'Mini Wok', 'Western Food', 'Muslim Food']
    },
    {
      time: 'Supper (8PM - 11PM)',
      period: 'supper',
      active: currentHour >= 20 && currentHour < 23,
      categories: ['Mini Wok', 'Fish Soup', 'Beverages']
    }
  ];

  // Get suggestions for a time slot
  const getSuggestionsForSlot = (slot) => {
    const slotItems = menuItems.filter(item => {
      // Filter by time-appropriate categories
      if (!slot.categories.includes(item.category)) return false;

      // Apply user's dietary filters if any
      if (filters.dietary.length > 0) {
        const hasMatchingTag = filters.dietary.some(diet => item.tags.includes(diet));
        if (!hasMatchingTag) return false;
      }

      // Apply budget filter
      if (item.price > filters.budget[1]) return false;

      return true;
    });

    // Return top 3 items sorted by popularity
    return slotItems.sort((a, b) => b.popularity - a.popularity).slice(0, 3);
  };

  return (
    <div style={{
      background: '#E8F5E9',
      borderRadius: '12px',
      padding: '2rem',
      marginBottom: '2rem',
      boxShadow: '0 4px 8px rgba(0, 0, 0, 0.08)'
    }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem', color: '#2D6A4F' }}>
        Time-Based Suggestions
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {timeSlots.map((slot) => {
          const suggestions = getSuggestionsForSlot(slot);
          
          return (
            <div
              key={slot.period}
              style={{
                background: slot.active ? 'white' : '#F8F9FA',
                border: slot.active ? '2px solid #FF8C42' : '1px solid #DEE2E6',
                borderRadius: '12px',
                padding: '1.5rem',
                position: 'relative',
                boxShadow: slot.active ? '0 4px 12px rgba(255, 140, 66, 0.2)' : '0 2px 4px rgba(0, 0, 0, 0.05)'
              }}
            >
              {slot.active && (
                <div style={{
                  position: 'absolute',
                  top: '-10px',
                  right: '1rem',
                  background: '#FF8C42',
                  color: 'white',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '12px',
                  fontSize: '0.75rem',
                  fontWeight: '600'
                }}>
                  NOW
                </div>
              )}

              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: 'bold',
                color: slot.active ? '#FF8C42' : '#2D6A4F',
                marginBottom: '1rem'
              }}>
                {slot.time}
              </h3>

              {suggestions.length === 0 ? (
                <p style={{ color: '#6C757D', fontSize: '0.875rem', fontStyle: 'italic' }}>
                  No items available for your preferences
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {suggestions.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        background: slot.active ? '#E8F5E9' : 'white',
                        padding: '0.75rem',
                        borderRadius: '8px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div style={{ flex: 1 }}>
                        <p style={{
                          fontWeight: '600',
                          color: '#1F2937',
                          marginBottom: '0.25rem',
                          fontSize: '0.875rem'
                        }}>
                          {item.name}
                        </p>
                        <p style={{
                          fontSize: '0.75rem',
                          color: '#6C757D'
                        }}>
                          {item.category}
                        </p>
                      </div>
                      <span style={{
                        fontWeight: 'bold',
                        color: '#2D6A4F',
                        fontSize: '1rem'
                      }}>
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimeBasedSuggestions;
