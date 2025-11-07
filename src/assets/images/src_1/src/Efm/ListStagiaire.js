// Q8

import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import './listStagiaire.css';

const ListStagiaire = () => {
  const stagiaires = useSelector((state) => state.stagiaire.liste);

  return (
    <div className="stagiaire-list">
      {stagiaires.map((stagiaire, index) => (
        <Link to={`/${stagiaire.nom}`} key={index} className="stagiaire-item">
          <img src={stagiaire.image} alt={`${stagiaire.nom} photo`} className="stagiaire-image" />
          <h3 className="stagiaire-name">{stagiaire.nom}</h3>
        </Link>
      ))}
    </div>
  );
};

export default ListStagiaire;
