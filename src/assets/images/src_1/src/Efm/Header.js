// Q 11

import React from 'react';
import { Link } from 'react-router-dom';
import './header.css';

const Header = () => {
  return (
    <div className="header">
      <Link to="/">Liste des stagiaires</Link>
      <Link to="/add">Ajouter un stagiaire</Link>
    </div>
  );
};

export default Header;