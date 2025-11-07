import React, { useState } from 'react';

const CalculBMI = () => {
  const [poids, setPoids] = useState('');
  const [taille, setTaille] = useState('');
  const [bmi, setBmi] = useState(null);

  const calculerBMI = () => {
    if (poids && taille) {
      
      const bmiValue = poids / Math.pow(taille / 100, 2);
      setBmi(bmiValue.toFixed(2)); 
    }
  };

  const getStatus = () => {
    if (bmi < 19) {
      return { text: 'Sous poids', color: 'red' };
    } else if (bmi > 25) {
      return { text: 'Surpoids', color: 'orange' };
    } else {
      return { text: 'Normale', color: 'green' };
    }
  };

  const status = bmi !== null ? getStatus() : null;

  return (
    <div>
      <h1>Calcul de l'Indice de Masse Corporelle (BMI)</h1>
      <div>
        <label>Taille (en cm) :</label>
        <input
          type="number"
          value={taille}
          onChange={(e) => setTaille(e.target.value)}
          placeholder="Entrez votre taille en cm"
        />
      </div>
      <div>
        <label>Poids (en kg) :</label>
        <input
          type="number"
          value={poids}
          onChange={(e) => setPoids(e.target.value)}
          placeholder="Entrez votre poids en kg"
        />
      </div>
      <button onClick={calculerBMI}>Calculer</button>

      {bmi !== null && (
        <div>
          <h3>Votre BMI est : {bmi}</h3>
          <p style={{ color: status.color }}>{status.text}</p>
        </div>
      )}
    </div>
  );
};

export default CalculBMI;