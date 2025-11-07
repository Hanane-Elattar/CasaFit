import React, { useState, useEffect } from 'react';

const CovidStats = () => {
  const [data, setData] = useState([]);  

 
  useEffect(() => {
    fetch('https://disease.sh/v3/covid-19/countries')
      .then((response) => response.json()) 
      .then((data) => setData(data)) 
      .catch((error) => console.error('Erreur de récupération des données:', error)); 
  }, []);

  return (
    <div>
      <h1>Statistiques COVID-19 par pays</h1>
      <ul>
        {data.map((countryData, index) => (
          <li key={index}>
            {countryData.country} -------- {countryData.cases}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CovidStats;
