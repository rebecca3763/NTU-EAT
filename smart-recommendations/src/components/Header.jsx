import React from 'react';

const Header = () => {
  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.25rem 3rem',
    background: 'white',
    borderBottom: '1px solid #DEE2E6',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  };

  const brandContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem'
  };

  const logoStyle = {
    width: '56px',
    height: '56px',
    objectFit: 'cover',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
  };

  const titleStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  const activeNavLinkStyle = {
    color: 'white',
    background: '#2D6A4F',
    padding: '0.625rem 1.25rem',
    borderRadius: '8px',
    fontWeight: '500',
    fontSize: '1rem',
    textDecoration: 'none',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
  };

  return (
    <header style={headerStyle}>
      {/* Brand Section - Cache bust v2 */}
      <div style={brandContainerStyle}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: '#2D6A4F', margin: 0 }}>
            NTU-EAT
          </h1>
          <p style={{ fontSize: '0.875rem', color: '#FF8C42', fontWeight: '500', margin: 0 }}>
            Fresh • Fast • Flavours
          </p>
        </div>
      </div>

      {/* Navigation - Only Smart Recommendations */}
      <div style={titleStyle}>
        <a href="#" style={activeNavLinkStyle}>Smart Recommendations</a>
      </div>
    </header>
  );
};

export default Header;
