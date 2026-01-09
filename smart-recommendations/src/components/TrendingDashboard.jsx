import React, { useState, useEffect } from 'react';

const TrendingDashboard = () => {
  const [trendingData, setTrendingData] = useState([]);
  const [timeFrame, setTimeFrame] = useState('today'); // today, week, month
  const [loading, setLoading] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState('orders'); // orders, rating, growth

  const timeFrames = [
    { id: 'today', label: 'Today', icon: '📅' },
    { id: 'week', label: 'This Week', icon: '📊' },
    { id: 'month', label: 'This Month', icon: '📈' }
  ];

  useEffect(() => {
    loadTrendingData(timeFrame);
  }, [timeFrame]);

  const loadTrendingData = async (period) => {
    setLoading(true);
    
    // Mock trending data - in real implementation, this would call your analytics API
    const mockTrendingItems = {
      today: [
        { 
          id: 1, name: "Brown Sugar Bubble Tea", category: "Beverages", 
          orders: 156, growth: +23, rating: 4.9, shop: "Tea Paradise",
          trend: "up", previousRank: 3, currentRank: 1, popularity: 94,
          peakHour: "2PM - 3PM", avgOrderTime: "2.5 mins", revenue: 624
        },
        { 
          id: 2, name: "Chicken Rice", category: "Chinese Food", 
          orders: 142, growth: +8, rating: 4.7, shop: "Famous Chicken Rice",
          trend: "up", previousRank: 1, currentRank: 2, popularity: 89,
          peakHour: "12PM - 1PM", avgOrderTime: "15 mins", revenue: 639
        },
        { 
          id: 3, name: "Mala Xiang Guo", category: "Chinese Food", 
          orders: 118, growth: +45, rating: 4.5, shop: "Mala Kingdom",
          trend: "up", previousRank: 8, currentRank: 3, popularity: 91,
          peakHour: "6PM - 7PM", avgOrderTime: "20 mins", revenue: 649
        },
        { 
          id: 4, name: "Vegetarian Curry", category: "Indian Food", 
          orders: 89, growth: +67, rating: 4.6, shop: "Spice Garden",
          trend: "up", previousRank: 12, currentRank: 4, popularity: 73,
          peakHour: "7PM - 8PM", avgOrderTime: "12 mins", revenue: 338.2
        },
        { 
          id: 5, name: "Fish & Chips", category: "Western", 
          orders: 76, growth: -12, rating: 4.4, shop: "Western Corner",
          trend: "down", previousRank: 4, currentRank: 5, popularity: 68,
          peakHour: "5PM - 6PM", avgOrderTime: "18 mins", revenue: 532
        }
      ],
      week: [
        { 
          id: 1, name: "Chicken Rice", category: "Chinese Food", 
          orders: 847, growth: +12, rating: 4.7, shop: "Famous Chicken Rice",
          trend: "up", previousRank: 1, currentRank: 1, popularity: 89,
          peakDay: "Wednesday", avgOrderTime: "15 mins", revenue: 3811.5
        },
        { 
          id: 2, name: "Brown Sugar Bubble Tea", category: "Beverages", 
          orders: 823, growth: +18, rating: 4.9, shop: "Tea Paradise",
          trend: "up", previousRank: 3, currentRank: 2, popularity: 94,
          peakDay: "Friday", avgOrderTime: "2.5 mins", revenue: 3292
        }
      ],
      month: [
        { 
          id: 1, name: "Chicken Rice", category: "Chinese Food", 
          orders: 3247, growth: +8, rating: 4.7, shop: "Famous Chicken Rice",
          trend: "stable", previousRank: 1, currentRank: 1, popularity: 89,
          peakWeek: "Week 3", avgOrderTime: "15 mins", revenue: 14611.5
        }
      ]
    };

    // Simulate API delay
    setTimeout(() => {
      setTrendingData(mockTrendingItems[period] || []);
      setLoading(false);
    }, 800);
  };

  const getTrendIcon = (trend, growth) => {
    if (trend === 'up' && growth > 20) return '🚀';
    if (trend === 'up') return '📈';
    if (trend === 'down') return '📉';
    return '➡️';
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-green-600';
    if (trend === 'down') return 'text-red-600';
    return 'text-gray-600';
  };

  const getRankChange = (current, previous) => {
    const change = previous - current;
    if (change > 0) return { icon: '↗️', color: 'text-green-600', text: `+${change}` };
    if (change < 0) return { icon: '↘️', color: 'text-red-600', text: `${change}` };
    return { icon: '➡️', color: 'text-gray-600', text: '0' };
  };

  const formatMetricValue = (item, metric) => {
    switch (metric) {
      case 'orders':
        return item.orders.toLocaleString();
      case 'rating':
        return `${item.rating}/5`;
      case 'growth':
        return `${item.growth > 0 ? '+' : ''}${item.growth}%`;
      default:
        return item.orders;
    }
  };

  const getMetricLabel = (metric) => {
    const labels = {
      orders: 'Orders',
      rating: 'Rating', 
      growth: 'Growth'
    };
    return labels[metric] || 'Orders';
  };

  if (loading) {
    return (
      <div style={{ background: '#E8F5E9', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '2rem' }}>
        <div>
          <div style={{ height: '2rem', background: '#D4E8DC', borderRadius: '0.5rem', width: '33%', marginBottom: '1.5rem' }}></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {[...Array(5)].map((_, i) => (
              <div key={i} style={{ height: '80px', background: '#D4E8DC', borderRadius: '0.5rem' }}></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#E8F5E9', borderRadius: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '2rem' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-teal flex items-center gap-3">
          📊 Trending Dashboard
        </h2>
        <div className="text-sm text-gray-500">
          What's popular on campus
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem', padding: '1rem', background: '#E8F5E9', borderRadius: '0.75rem' }}>
        {/* Time Frame Selection */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#2D6A4F' }}>Period:</label>
          <div style={{ display: 'flex', gap: '0.25rem' }}>
            {timeFrames.map(frame => (
              <button
                key={frame.id}
                onClick={() => setTimeFrame(frame.id)}
                style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  transition: 'all 0.3s',
                  border: 'none',
                  cursor: 'pointer',
                  background: timeFrame === frame.id ? '#2D6A4F' : 'white',
                  color: timeFrame === frame.id ? 'white' : '#2D6A4F',
                  boxShadow: timeFrame === frame.id ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                }}
                onMouseEnter={(e) => {
                  if (timeFrame !== frame.id) e.currentTarget.style.background = '#D4E8DC';
                }}
                onMouseLeave={(e) => {
                  if (timeFrame !== frame.id) e.currentTarget.style.background = 'white';
                }}
              >
                {frame.icon} {frame.label}
              </button>
            ))}
          </div>
        </div>

        {/* Metric Selection */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <label style={{ fontSize: '0.875rem', fontWeight: '500', color: '#2D6A4F' }}>Sort by:</label>
          <select 
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            style={{ padding: '0.25rem 0.75rem', border: '1px solid #D4E8DC', borderRadius: '0.5rem', fontSize: '0.875rem', background: 'white', color: '#2D6A4F', outline: 'none' }}
          >
            <option value="orders">Order Count</option>
            <option value="rating">Rating</option>
            <option value="growth">Growth Rate</option>
          </select>
        </div>
      </div>

      {/* Trending Items List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {trendingData
          .sort((a, b) => {
            switch (selectedMetric) {
              case 'rating': return b.rating - a.rating;
              case 'growth': return b.growth - a.growth;
              default: return b.orders - a.orders;
            }
          })
          .map((item, index) => {
            const rankChange = getRankChange(item.currentRank, item.previousRank);
            return (
              <div key={item.id} style={{ background: '#E8F5E9', borderRadius: '0.75rem', padding: '1.5rem', transition: 'background 0.3s' }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#D4E8DC'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#E8F5E9'}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  {/* Left Side - Rank and Item Info */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    {/* Rank Badge */}
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <div style={{
                        fontSize: '1.5rem',
                        fontWeight: 'bold',
                        color: index === 0 ? '#EAB308' : index === 1 ? '#9CA3AF' : index === 2 ? '#D97706' : '#666'
                      }}>
                        #{index + 1}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: rankChange.color, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <span>{rankChange.icon}</span>
                        <span>{rankChange.text}</span>
                      </div>
                    </div>

                    {/* Item Details */}
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#2D6A4F' }}>{item.name}</h3>
                        <span style={{ color: item.trend === 'up' ? '#059669' : item.trend === 'down' ? '#DC2626' : '#666', fontSize: '0.875rem', fontWeight: '500' }}>
                          {getTrendIcon(item.trend, item.growth)}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.875rem', color: '#666' }}>
                        <span> {item.shop}</span>
                        <span> {item.category}</span>
                        <span> {item.rating}</span>
                        <span> {item.popularity}% popular</span>
                      </div>
                      
                      {/* Additional Stats based on timeframe */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.75rem', color: '#888', marginTop: '0.5rem' }}>
                        {timeFrame === 'today' && (
                          <>
                            <span> Peak: {item.peakHour}</span>
                            <span> Avg prep: {item.avgOrderTime}</span>
                          </>
                        )}
                        {timeFrame === 'week' && (
                          <>
                            <span> Peak day: {item.peakDay}</span>
                            <span> Avg prep: {item.avgOrderTime}</span>
                          </>
                        )}
                        {timeFrame === 'month' && (
                          <>
                            <span>Peak week: {item.peakWeek}</span>
                            <span> Avg prep: {item.avgOrderTime}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Metrics */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                    {/* Primary Metric */}
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2D6A4F' }}>
                        {formatMetricValue(item, selectedMetric)}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#666' }}>{getMetricLabel(selectedMetric)}</div>
                    </div>

                    {/* Growth Indicator */}
                    <div style={{ textAlign: 'center' }}>
                      <div style={{
                        fontSize: '1.25rem',
                        fontWeight: 'bold',
                        color: item.trend === 'up' ? '#059669' : item.trend === 'down' ? '#DC2626' : '#666'
                      }}>
                        {item.growth > 0 ? '+' : ''}{item.growth}%
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#666' }}>Growth</div>
                    </div>

                    {/* Revenue */}
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#FF8C42' }}>
                        ${item.revenue.toLocaleString()}
                      </div>
                      <div style={{ fontSize: '0.875rem', color: '#666' }}>Revenue</div>
                    </div>

                    {/* Action Button */}
                    <button style={{ background: '#FF8C42', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.5rem', fontWeight: '500', border: 'none', cursor: 'pointer', transition: 'background 0.3s' }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#E67A2E'}
                      onMouseLeave={(e) => e.currentTarget.style.background = '#FF8C42'}>
                      View Details
                    </button>
                  </div>
                </div>

                {/* Progress Bar for Popularity */}
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.875rem', color: '#666', marginBottom: '0.25rem' }}>
                    <span>Campus Popularity</span>
                    <span>{item.popularity}%</span>
                  </div>
                  <div style={{ width: '100%', background: '#D4E8DC', borderRadius: '9999px', height: '8px' }}>
                    <div 
                      style={{
                        background: 'linear-gradient(to right, #FF8C42, #FFA562)',
                        height: '8px',
                        borderRadius: '9999px',
                        transition: 'width 1s',
                        width: `${item.popularity}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Summary Stats */}
      <div style={{ marginTop: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', padding: '1rem', background: '#E8F5E9', borderRadius: '0.75rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2D6A4F' }}>
            {trendingData.reduce((sum, item) => sum + item.orders, 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#666' }}>Total Orders</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#FF8C42' }}>
            ${trendingData.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#666' }}>Total Revenue</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#059669' }}>
            {trendingData.filter(item => item.trend === 'up').length}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#666' }}>Items Trending Up</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#9333EA' }}>
            {(trendingData.reduce((sum, item) => sum + item.rating, 0) / trendingData.length).toFixed(1)}
          </div>
          <div style={{ fontSize: '0.875rem', color: '#666' }}>Avg Rating</div>
        </div>
      </div>

      {/* Empty State */}
      {trendingData.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem 0' }}>
          <div style={{ fontSize: '3.75rem', marginBottom: '1rem' }}>📊</div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#2D6A4F', marginBottom: '0.5rem' }}>No trending data available</h3>
          <p style={{ color: '#666' }}>Check back later for trending insights</p>
        </div>
      )}
    </div>
  );
};

export default TrendingDashboard;