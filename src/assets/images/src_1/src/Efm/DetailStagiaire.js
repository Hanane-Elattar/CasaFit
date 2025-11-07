// Q9

import React from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

const DetailStagiaire = () => {
  const { nom } = useParams();
  const stagiaire = useSelector((state) =>
    state.stagiaire.liste.find((s) => s.nom === nom)
  );

  if (!stagiaire) return <p>Stagiaire non trouvé</p>;

  return (
    <div>
      <img src={stagiaire.image} alt={stagiaire.nom} />
      <h2>{stagiaire.nom}</h2>
      <p>Prénom : {stagiaire.prenom}</p>
      <p>Filière : {stagiaire.filiere}</p>
    </div>
  );
};

export default DetailStagiaire;