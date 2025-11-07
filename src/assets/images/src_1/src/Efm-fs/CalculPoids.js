import React, { useState } from 'react';

const CalculPoids = () => {
  const [taille, setTaille] = useState('');
  const [sexe, setSexe] = useState('homme');
  const [poidsIdeal, setPoidsIdeal] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!Number.isInteger(Number(taille))) {
      setErrorMessage("La taille doit être un entier.");
    } else if (taille < 150) {
      setErrorMessage("La taille doit être supérieure ou égale à 150 cm.");
    } else {
      setErrorMessage('');
      let poids;
      if (sexe === 'homme') {
        poids = taille - 100 - (taille - 150) / 4;
      } else {
        poids = taille - 100 - (taille - 150) / 2.5;
      }
      setPoidsIdeal(poids.toFixed(2)); 
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="taille">Votre taille (en cm) :</label>
          <input 
            type="number" 
            id="taille" 
            value={taille} 
            onChange={(e) => setTaille(e.target.value)} 
            placeholder="Entrez votre taille" 
          />
        </div>

        <div>
          <label htmlFor="sexe">Sexe :</label>
          <select 
            id="sexe" 
            value={sexe} 
            onChange={(e) => setSexe(e.target.value)}
          >
            <option value="homme">Homme</option>
            <option value="femme">Femme</option>
          </select>
        </div>

        <button type="submit">Calculer le poids idéal</button>
      </form>

      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      
      {poidsIdeal && <p>Votre poids idéal est : {poidsIdeal} kg</p>}
    </div>
  );
};

export default CalculPoids;
