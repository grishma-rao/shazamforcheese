import React, { useRef, useState } from 'react';

const ImageUpload = ({ onImageUpload, uploadedImage }) => {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleFileSelect = (file) => {
    if (file && file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      onImageUpload(file, imageUrl);
    } else {
      alert('Please select a valid image file.');
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    
    if (imageFile) {
      handleFileSelect(imageFile);
    } else {
      alert('Please drop a valid image file.');
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="card">
      <h2 style={{ color: '#333', marginBottom: '20px' }}>📷 Upload Cheese Photo</h2>
      
      <div 
        className={`upload-area ${isDragOver ? 'drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileInputChange}
          style={{ display: 'none' }}
        />
        
        {uploadedImage ? (
          <div>
            <img 
              src={uploadedImage.url} 
              alt="Uploaded cheese" 
              className="uploaded-image"
            />
            <p style={{ marginTop: '15px', color: '#28a745' }}>
              ✅ Image uploaded successfully! Click to change.
            </p>
          </div>
        ) : (
          <div>
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>📱</div>
            <p style={{ fontSize: '18px', marginBottom: '10px', color: '#333' }}>
              <strong>Drag & drop your cheese photo here</strong>
            </p>
            <p style={{ color: '#666' }}>
              or click to browse files
            </p>
            <p style={{ fontSize: '14px', color: '#999', marginTop: '10px' }}>
              Supports JPG, PNG, GIF, WebP
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUpload;