import React from 'react';

const CheeseResults = ({ results }) => {
  if (!results || results.length === 0) {
    return (
      <div className="card">
        <div className="no-results">
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>🤔</div>
          <p>No matching cheeses found.</p>
          <p style={{ fontSize: '14px', marginTop: '10px' }}>
            Try adjusting your selections or uploading a different image.
          </p>
        </div>
      </div>
    );
  }

  const formatValue = (value) => {
    if (!value || value === 'NA') return 'Unknown';
    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  return (
    <div className="card">
      <h2 style={{ color: '#333', marginBottom: '25px' }}>
        🎯 Cheese Identification Results ({results.length} matches)
      </h2>
      
      <div className="results-grid">
        {results.map((cheese, index) => (
          <div key={index} className="cheese-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
              <h3>{formatValue(cheese.cheese)}</h3>
              <span className="match-score">{cheese.confidence}% match</span>
            </div>
            
            <div className="cheese-details">
              <div className="detail-item">
                <div className="detail-label">Origin</div>
                <div className="detail-value">{formatValue(cheese.country)}</div>
              </div>
              
              <div className="detail-item">
                <div className="detail-label">Milk Type</div>
                <div className="detail-value">{formatValue(cheese.milk)}</div>
              </div>
              
              <div className="detail-item">
                <div className="detail-label">Type</div>
                <div className="detail-value">{formatValue(cheese.type)}</div>
              </div>
              
              <div className="detail-item">
                <div className="detail-label">Texture</div>
                <div className="detail-value">{formatValue(cheese.texture)}</div>
              </div>
              
              <div className="detail-item">
                <div className="detail-label">Color</div>
                <div className="detail-value">{formatValue(cheese.color)}</div>
              </div>
              
              <div className="detail-item">
                <div className="detail-label">Flavor</div>
                <div className="detail-value">{formatValue(cheese.flavor)}</div>
              </div>
            </div>

            {cheese.matchedFeatures && cheese.matchedFeatures.length > 0 && (
              <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f0f8ff', borderRadius: '6px' }}>
                <div style={{ fontSize: '12px', fontWeight: '600', color: '#0066cc', marginBottom: '5px' }}>
                  MATCHED FEATURES:
                </div>
                <div style={{ fontSize: '12px', color: '#333' }}>
                  {cheese.matchedFeatures.join(' • ')}
                </div>
              </div>
            )}

            {cheese.region && cheese.region !== 'NA' && (
              <div style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
                <strong>Region:</strong> {formatValue(cheese.region)}
              </div>
            )}

            {cheese.producers && cheese.producers !== 'NA' && (
              <div style={{ marginTop: '5px', fontSize: '14px', color: '#666' }}>
                <strong>Producer:</strong> {formatValue(cheese.producers)}
              </div>
            )}

            {cheese.aroma && cheese.aroma !== 'NA' && (
              <div style={{ marginTop: '5px', fontSize: '14px', color: '#666' }}>
                <strong>Aroma:</strong> {formatValue(cheese.aroma)}
              </div>
            )}

            {cheese.url && (
              <div style={{ marginTop: '15px', textAlign: 'center' }}>
                <a 
                  href={cheese.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ 
                    color: '#ff6b35', 
                    textDecoration: 'none', 
                    fontSize: '14px',
                    fontWeight: '600'
                  }}
                >
                  Learn More →
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheeseResults;