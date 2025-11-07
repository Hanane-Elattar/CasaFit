// src/Ex2-Redux/ListeEtudiants.js
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { supprimerEtudiant } from '../Ex2-Redux/sliceEtudiants'; 

function ListeEtudiants() {
  const dispatch = useDispatch();
  const etudiants = useSelector((state) => state.etudiants.dbEtudiants);

  const handleDelete = (id) => {
    dispatch(supprimerEtudiant(id));
  };

  return (
    <div>
      <h2>Liste des Etudiants</h2>
      <ul>
        {etudiants.map((etudiant) => (
          <li key={etudiant.id}>
            <p>{etudiant.nom} - {etudiant.filiere}</p>
            <button onClick={() => handleDelete(etudiant.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListeEtudiants;
