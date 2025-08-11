import React, { useState, useEffect } from 'react';
import Papa from 'papaparse';
import ImageUpload from './components/ImageUpload';
import UserInputForm from './components/UserInputForm';
import CheeseResults from './components/CheeseResults';
import { matchCheeses } from './utils/cheeseMatching';

function App() {
  const [cheeseData, setCheeseData] = useState([]);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [userInputs, setUserInputs] = useState({
    textures: [],
    types: []
  });
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    loadCheeseData();
  }, []);

  const loadCheeseData = async () => {
    try {
      const response = await fetch('/cheeses.csv');
      const csvText = await response.text();
      
      Papa.parse(csvText, {
        header: true,
        complete: (result) => {
          setCheeseData(result.data.filter(row => row.cheese && row.cheese.trim()));
          setIsLoading(false);
        },
        error: (error) => {
          console.error('Error loading cheese data:', error);
          setIsLoading(false);
        }
      });
    } catch (error) {
      console.error('Error fetching cheese data:', error);
      setIsLoading(false);
    }
  };

  const handleImageUpload = (imageFile, imageUrl) => {
    setUploadedImage({ file: imageFile, url: imageUrl });
    setResults([]);
  };

  const handleUserInputChange = (inputs) => {
    setUserInputs(inputs);
  };

  const handleAnalyze = async () => {
    if (!uploadedImage || (!userInputs.textures.length && !userInputs.types.length)) {
      alert('Please upload an image and select at least one texture or type characteristic.');
      return;
    }

    setIsAnalyzing(true);
    
    try {
      const matches = await matchCheeses(cheeseData, userInputs, uploadedImage);
      setResults(matches);
    } catch (error) {
      console.error('Error analyzing cheese:', error);
      alert('Error analyzing cheese. Please try again.');
    }
    
    setIsAnalyzing(false);
  };

  if (isLoading) {
    return (
      <div className="container">
        <div className="card">
          <h1 style={{ textAlign: 'center', color: '#ff6b35' }}>🧀 Shazam for Cheese</h1>
          <p style={{ textAlign: 'center' }}>Loading cheese database...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1 style={{ textAlign: 'center', color: '#ff6b35', marginBottom: '10px' }}>
          🧀 Shazam for Cheese
        </h1>
        <p style={{ textAlign: 'center', color: '#666', fontSize: '18px' }}>
          Upload a photo of cheese and describe its characteristics to identify it!
        </p>
      </div>

      <ImageUpload onImageUpload={handleImageUpload} uploadedImage={uploadedImage} />
      
      <UserInputForm onInputChange={handleUserInputChange} />
      
      <div className="card" style={{ textAlign: 'center' }}>
        <button 
          className="btn" 
          onClick={handleAnalyze}
          disabled={!uploadedImage || isAnalyzing || (!userInputs.textures.length && !userInputs.types.length)}
        >
          {isAnalyzing ? 'Analyzing...' : '🔍 Identify Cheese'}
        </button>
      </div>

      {results.length > 0 && <CheeseResults results={results} />}
      
      <div className="card">
        <p style={{ textAlign: 'center', color: '#888', fontSize: '14px' }}>
          Database contains {cheeseData.length} different cheeses from around the world
        </p>
      </div>
    </div>
  );
}

export default App;