export const matchCheeses = async (cheeseData, userInputs, uploadedImage) => {
  const { textures, types } = userInputs;
  
  const matches = cheeseData.map(cheese => {
    let score = 0;
    let matchedFeatures = [];

    const cheeseTexture = cheese.texture ? cheese.texture.toLowerCase() : '';
    const cheeseType = cheese.type ? cheese.type.toLowerCase() : '';

    textures.forEach(texture => {
      if (cheeseTexture.includes(texture.toLowerCase())) {
        score += 2;
        matchedFeatures.push(`Texture: ${texture}`);
      }
    });

    types.forEach(type => {
      if (cheeseType.includes(type.toLowerCase())) {
        score += 2;
        matchedFeatures.push(`Type: ${type}`);
      }
    });

    const colorMatch = analyzeImageColor(uploadedImage, cheese.color);
    score += colorMatch.score;
    if (colorMatch.matched) {
      matchedFeatures.push(`Color: ${cheese.color}`);
    }

    return {
      ...cheese,
      matchScore: score,
      matchedFeatures,
      confidence: Math.min(Math.round((score / (textures.length + types.length + 1)) * 100), 100)
    };
  });

  return matches
    .filter(match => match.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 10);
};

const analyzeImageColor = (uploadedImage, cheeseColor) => {
  if (!cheeseColor || cheeseColor === 'NA') {
    return { score: 0, matched: false };
  }

  const colorKeywords = {
    white: ['white', 'ivory', 'cream'],
    yellow: ['yellow', 'golden', 'pale yellow'],
    orange: ['orange', 'amber'],
    blue: ['blue'],
    green: ['green'],
    red: ['red', 'pink'],
    brown: ['brown', 'tan']
  };

  const cheeseColorLower = cheeseColor.toLowerCase();
  
  for (const [, keywords] of Object.entries(colorKeywords)) {
    if (keywords.some(keyword => cheeseColorLower.includes(keyword))) {
      return { score: 1, matched: true };
    }
  }

  return { score: 0.5, matched: false };
};

export const getUniqueValues = (data, field) => {
  const values = new Set();
  
  data.forEach(item => {
    if (item[field] && item[field] !== 'NA') {
      const fieldValues = item[field].split(',').map(v => v.trim().toLowerCase());
      fieldValues.forEach(value => values.add(value));
    }
  });

  return Array.from(values).sort();
};