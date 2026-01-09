import React, { useState } from 'react';
import Header from './components/Header';
import DietaryPreferences from './components/DietaryPreferences';
import TimeBasedSuggestions from './components/TimeBasedSuggestions';
import SmartRecommendations from './components/SmartRecommendations';

function App() {
  const [filters, setFilters] = useState({
    dietary: [],
    spiceLevel: 'medium',
    budget: [0, 10],
    category: 'All'
  });

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F8F9FA' }}>
      <Header />
      
      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, #2D6A4F 0%, #1B4D3E 100%)',
        color: 'white',
        padding: '3rem 0',
        textAlign: 'center',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: 'bold', 
            marginBottom: '1rem',
            textShadow: '3px 3px 6px rgba(0, 0, 0, 0.5)',
            color: '#FEFEFE',
            letterSpacing: '-0.5px',
            WebkitTextStroke: '0.5px rgba(0, 0, 0, 0.3)'
          }}>
            Smart Food Recommendations
          </h1>
          <p style={{ fontSize: '1.125rem', opacity: 1, maxWidth: '800px', margin: '0 auto', color: '#EFEFEF', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.4)' }}>
            Discover personalised meal suggestions based on your preferences, dietary needs, and time of day
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <DietaryPreferences onFilterChange={handleFilterChange} />
        <TimeBasedSuggestions filters={filters} />
        <SmartRecommendations filters={filters} />
      </div>
    </div>
  );
}

export default App;
