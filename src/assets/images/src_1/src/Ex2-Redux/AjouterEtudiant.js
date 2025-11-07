import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ajouterEtudiant } from '../Ex2-Redux/sliceEtudiants';

function AjouterEtudiant() {
  const [nom, setNom] = useState('');
  const [filiere, setFiliere] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newEtudiant = {
      id: `Etudiant ${Math.floor(Math.random() * 10000)}`, 
      nom,
      filiere
    };
    dispatch(ajouterEtudiant(newEtudiant));
    setNom('');
    setFiliere('');
  };

  return (
    <div>
      <h2>Ajouter un Etudiant</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Nom" 
          value={nom} 
          onChange={(e) => setNom(e.target.value)} 
          required 
        />
        <input 
          type="text" 
          placeholder="Filière" 
          value={filiere} 
          onChange={(e) => setFiliere(e.target.value)} 
          required 
        />
        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}

export default AjouterEtudiant;
