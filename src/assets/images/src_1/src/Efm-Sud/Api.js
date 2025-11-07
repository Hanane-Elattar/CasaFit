import React, { useState, useEffect } from 'react';

const Api = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch('https://freejson.com/api/articles')
      .then(response => response.json())
      .then(data => setArticles(data))
      .catch(error => console.error('Error fetching data:', error)); 
  }, []); 

  return (
    <div>
      <h1>Articles</h1>
      <ul>
        {articles.map(article => (
          <li key={article.id}>{article.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Api;