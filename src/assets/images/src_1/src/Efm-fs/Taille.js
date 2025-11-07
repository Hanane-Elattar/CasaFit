// Q-b

import React, { useState } from 'react';

const Taille = () => {
  const [taille, setTaille] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
  // Q-c
    if (!Number.isInteger(Number(taille))) {
      setErrorMessage("La taille doit être un entier.");
    } else if (taille < 150) {
      setErrorMessage("La taille doit être supérieure ou égale à 150 cm.");
    } else {
      setErrorMessage('');
      console.log("Formulaire soumis !");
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
        <button type="submit">Soumettre</button>
      </form>

      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
    </div>
  );
};

export default Taille;
