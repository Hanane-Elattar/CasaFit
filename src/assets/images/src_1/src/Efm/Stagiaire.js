// Q7

import React from 'react';
import './Stagiaire.css'; 


const Stagiaire = ({ nom, prenom, age }) => {
  return (
    <div className="stagiaire">
      <p><strong>Nom :</strong> {nom}</p>
      <p><strong>Prénom :</strong> {prenom}</p>
      <p><strong>Âge :</strong> {age}</p>
    </div>
  );
};

export default Stagiaire;