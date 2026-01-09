import React, { useState } from 'react';

const DietaryPreferences = ({ onFilterChange }) => {
  const [selectedDietary, setSelectedDietary] = useState([]);
  const [spiceLevel, setSpiceLevel] = useState('medium');
  const [budget, setBudget] = useState([0, 10]);
  const [category, setCategory] = useState('All');

  const categories = [
    'All', 'Nasi Padang', 'Chinese Food', 'Muslim Food', 
    'Western Food', 'Fish Soup', 'Mini Wok', 'Beverages', 
    'Fruit', 'Sandwiches'
  ];

  const dietaryOptions = [
    { id: 'vegetarian', label: 'Vegetarian', icon: '🥗' },
    { id: 'vegan', label: 'Vegan', icon: '🌱' },
    { id: 'halal', label: 'Halal', icon: '☪️' },
    { id: 'healthy', label: 'Healthy', icon: '💪' }
  ];

  const handleDietaryToggle = (id) => {
    const newDietary = selectedDietary.includes(id)
      ? selectedDietary.filter(item => item !== id)
      : [...selectedDietary, id];
    
    setSelectedDietary(newDietary);
    updateFilters({ dietary: newDietary });
  };

  const handleSpiceChange = (level) => {
    setSpiceLevel(level);
    updateFilters({ spiceLevel: level });
  };

  const handleBudgetChange = (e) => {
    const newBudget = [0, parseFloat(e.target.value)];
    setBudget(newBudget);
    updateFilters({ budget: newBudget });
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    updateFilters({ category: cat });
  };

  const updateFilters = (changes) => {
    const newFilters = {
      dietary: selectedDietary,
      spiceLevel,
      budget,
      category,
      ...changes
    };
    onFilterChange(newFilters);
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
        Your Preferences
      </h2>

      {/* Dietary Restrictions */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#1F2937' }}>
          Dietary Restrictions
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
          {dietaryOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => handleDietaryToggle(option.id)}
              style={{
                padding: '0.75rem 1rem',
                background: selectedDietary.includes(option.id) ? '#2D6A4F' : 'white',
                color: selectedDietary.includes(option.id) ? 'white' : '#1F2937',
                border: '2px solid',
                borderColor: selectedDietary.includes(option.id) ? '#2D6A4F' : '#DEE2E6',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <span>{option.icon}</span>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Category Selection */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#1F2937' }}>
          Food Category
        </h3>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              style={{
                padding: '0.5rem 1rem',
                background: category === cat ? '#FF8C42' : 'white',
                color: category === cat ? 'white' : '#1F2937',
                border: '1px solid',
                borderColor: category === cat ? '#FF8C42' : '#DEE2E6',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: category === cat ? '600' : '500',
                fontSize: '0.875rem',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Spice Level */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#1F2937' }}>
          Spice Preference
        </h3>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['mild', 'medium', 'spicy'].map((level) => (
            <button
              key={level}
              onClick={() => handleSpiceChange(level)}
              style={{
                padding: '0.5rem 1.5rem',
                background: spiceLevel === level ? '#FF8C42' : 'white',
                color: spiceLevel === level ? 'white' : '#1F2937',
                border: '1px solid',
                borderColor: spiceLevel === level ? '#FF8C42' : '#DEE2E6',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: spiceLevel === level ? '600' : '500',
                textTransform: 'capitalize',
                transition: 'all 0.2s'
              }}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Budget Range */}
      <div>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem', color: '#1F2937' }}>
          Budget: $0 - ${budget[1].toFixed(1)}
        </h3>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={budget[1]}
          onChange={handleBudgetChange}
          style={{
            width: '100%',
            height: '8px',
            borderRadius: '4px',
            background: '#DEE2E6',
            cursor: 'pointer'
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', color: '#6C757D', fontSize: '0.875rem' }}>
          <span>$0</span>
          <span>$10</span>
        </div>
      </div>
    </div>
  );
};

export default DietaryPreferences;
