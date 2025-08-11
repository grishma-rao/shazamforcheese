import React, { useState } from 'react';

const UserInputForm = ({ onInputChange }) => {
  const [selectedTextures, setSelectedTextures] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);

  const textureOptions = [
    'buttery', 'creamy', 'dense', 'firm', 'elastic', 'smooth', 'soft', 'hard',
    'crumbly', 'springy', 'open', 'supple', 'semi firm'
  ];

  const typeOptions = [
    'soft', 'hard', 'semi-soft', 'artisan', 'brined', 'semi-hard', 'firm',
    'blue-veined', 'soft-ripened'
  ];

  const handleTextureChange = (texture) => {
    const newTextures = selectedTextures.includes(texture)
      ? selectedTextures.filter(t => t !== texture)
      : [...selectedTextures, texture];
    
    setSelectedTextures(newTextures);
    onInputChange({ textures: newTextures, types: selectedTypes });
  };

  const handleTypeChange = (type) => {
    const newTypes = selectedTypes.includes(type)
      ? selectedTypes.filter(t => t !== type)
      : [...selectedTypes, type];
    
    setSelectedTypes(newTypes);
    onInputChange({ textures: selectedTextures, types: newTypes });
  };

  return (
    <div className="card">
      <h2 style={{ color: '#333', marginBottom: '25px' }}>🧀 Describe the Cheese</h2>
      
      <div className="form-group">
        <label>Texture Characteristics</label>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>
          Select all textures that describe this cheese:
        </p>
        <div className="checkbox-group">
          {textureOptions.map(texture => (
            <label key={texture} className="checkbox-item">
              <input
                type="checkbox"
                checked={selectedTextures.includes(texture)}
                onChange={() => handleTextureChange(texture)}
              />
              <span style={{ textTransform: 'capitalize' }}>{texture}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label>Cheese Type Categories</label>
        <p style={{ color: '#666', fontSize: '14px', marginBottom: '15px' }}>
          Select the types that best match this cheese:
        </p>
        <div className="checkbox-group">
          {typeOptions.map(type => (
            <label key={type} className="checkbox-item">
              <input
                type="checkbox"
                checked={selectedTypes.includes(type)}
                onChange={() => handleTypeChange(type)}
              />
              <span style={{ textTransform: 'capitalize' }}>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {(selectedTextures.length > 0 || selectedTypes.length > 0) && (
        <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>Selected Characteristics:</h4>
          {selectedTextures.length > 0 && (
            <p style={{ margin: '5px 0', color: '#666' }}>
              <strong>Textures:</strong> {selectedTextures.join(', ')}
            </p>
          )}
          {selectedTypes.length > 0 && (
            <p style={{ margin: '5px 0', color: '#666' }}>
              <strong>Types:</strong> {selectedTypes.join(', ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default UserInputForm;